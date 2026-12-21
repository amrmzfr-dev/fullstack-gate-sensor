using GateSensor.Api.Data;
using GateSensor.Api.Models;
using GateSensor.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GateSensor.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(
    AppDbContext dbContext,
    IJwtTokenService jwtTokenService,
    IHubHandoffService hubHandoffService) : ControllerBase
{
    private static readonly PasswordHasher<User> PasswordHasher = new();

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<ActionResult<LoginResponse>> LoginAsync(
        [FromBody] LoginRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest("Username and password are required.");
        }

        var username = request.Username.Trim().ToLowerInvariant();
        var user = await dbContext.Users
            .FirstOrDefaultAsync(u => u.Username == username, cancellationToken);

        if (user is null)
        {
            return Unauthorized("Invalid username or password.");
        }

        var result = PasswordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (result == PasswordVerificationResult.Failed)
        {
            return Unauthorized("Invalid username or password.");
        }

        var token = jwtTokenService.GenerateToken(user.Id, user.Username);
        return Ok(new LoginResponse(token, user.Username));
    }

    [HttpGet("me")]
    public ActionResult<MeResponse> Me()
    {
        var username = User.FindFirst(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.UniqueName)?.Value;
        return Ok(new MeResponse(username ?? string.Empty));
    }

    // A link that signs the current user straight into the office hub app,
    // where the gate now lives. Valid for one minute, one use.
    [HttpPost("handoff")]
    public ActionResult<HandoffResponse> Handoff()
    {
        var username = User.FindFirst(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.UniqueName)?.Value;
        if (string.IsNullOrWhiteSpace(username))
        {
            return Unauthorized();
        }

        var url = hubHandoffService.CreateLink(username);
        return url is null
            ? StatusCode(StatusCodes.Status503ServiceUnavailable, "Moving to the office hub app is not set up.")
            : Ok(new HandoffResponse(url));
    }

    public sealed record LoginRequest(string Username, string Password);
    public sealed record LoginResponse(string Token, string Username);
    public sealed record MeResponse(string Username);
    public sealed record HandoffResponse(string Url);
}
