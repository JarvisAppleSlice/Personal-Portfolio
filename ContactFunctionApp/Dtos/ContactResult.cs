namespace ContactFunctionApp.Dtos;

public enum ContactResultStatus
{
    Success,
    ValidationFailed,
    ConfigurationError,
    SendFailed,
}

public class ContactResult
{
    public required ContactResultStatus Status { get; init; }
    public IReadOnlyList<string> Errors { get; init; } = Array.Empty<string>();

    public static ContactResult Ok() =>
        new() { Status = ContactResultStatus.Success };

    public static ContactResult ValidationFailed(IReadOnlyList<string> errors) =>
        new() { Status = ContactResultStatus.ValidationFailed, Errors = errors };

    public static ContactResult ConfigurationError(string error) =>
        new() { Status = ContactResultStatus.ConfigurationError, Errors = [error] };

    public static ContactResult SendFailed(string error) =>
        new() { Status = ContactResultStatus.SendFailed, Errors = [error] };
}
