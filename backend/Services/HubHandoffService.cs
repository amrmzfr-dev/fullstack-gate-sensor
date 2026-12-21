using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace GateSensor.Api.Services;

// Signs a one-minute, one-use pass with Handoff:Key, a key shared only with
// the office hub server (SmartDoor.Api GateHandoffService checks it). It is a
// different key from Jwt:Key, so this app's normal sign-ins can never be used
// as a pass, and a pass can never be used here.
public class HubHandoffService(IConfiguration configuration) : IHubHandoffService
{
    private const string Issuer = "gate-sensor";
    private const string Audience = "office-hub";
    private const int MinKeyLength = 32;
    private static readonly TimeSpan PassLifetime = TimeSpan.FromSeconds(60);
    private const string DefaultTargetUrl = "https://utils.czeros.tech";

    public string? CreateLink(string username)
    {
        var key = configuration["Handoff:Key"];
        if (string.IsNullOrEmpty(key) || key.Length < MinKeyLength)
        {
            return null;
        }

        var target = (configuration["Handoff:TargetUrl"] ?? DefaultTargetUrl).TrimEnd('/');
        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: Issuer,
            audience: Audience,
            claims:
            [
                new Claim(JwtRegisteredClaimNames.UniqueName, username),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            ],
            notBefore: DateTime.UtcNow,
            expires: DateTime.UtcNow.Add(PassLifetime),
            signingCredentials: credentials);

        var pass = new JwtSecurityTokenHandler().WriteToken(token);
        // After "#": the browser never sends it to the server, so it stays
        // out of web server and proxy logs.
        return $"{target}/#handoff={Uri.EscapeDataString(pass)}";
    }
}
