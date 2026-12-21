namespace GateSensor.Api.Services;

// One-tap move to the office hub app (utils.czeros.tech): makes a link that
// signs the person in there without typing their password again.
public interface IHubHandoffService
{
    // The office hub link for this username, or null when the feature is
    // off (no Handoff:Key configured).
    string? CreateLink(string username);
}
