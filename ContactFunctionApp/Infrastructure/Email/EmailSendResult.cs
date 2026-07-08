namespace ContactFunctionApp.Infrastructure.Email;

public enum EmailSendErrorType
{
    None,
    ConfigurationError,
    TransportError,
}

public class EmailSendResult
{
    public required bool Success { get; init; }
    public EmailSendErrorType ErrorType { get; init; } = EmailSendErrorType.None;
    public string? Error { get; init; }

    public static EmailSendResult Ok() => new() { Success = true };

    public static EmailSendResult ConfigurationError(string error) =>
        new() { Success = false, ErrorType = EmailSendErrorType.ConfigurationError, Error = error };

    public static EmailSendResult TransportError(string error) =>
        new() { Success = false, ErrorType = EmailSendErrorType.TransportError, Error = error };
}
