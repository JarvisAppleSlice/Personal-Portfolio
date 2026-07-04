using System.ComponentModel.DataAnnotations;
using ContactFunctionApp.Dtos;
using ContactFunctionApp.Infrastructure.Email;
using Microsoft.Extensions.Logging;

namespace ContactFunctionApp.Services;

public class ContactService : IContactService
{
    private const string RecipientEmail = "samuel.s.jarvis@gmail.com";
    private const string FromAddress = "Portfolio Contact <onboarding@resend.dev>";

    private readonly IEmailSender _emailSender;
    private readonly ILogger<ContactService> _logger;

    public ContactService(IEmailSender emailSender, ILogger<ContactService> logger)
    {
        _emailSender = emailSender;
        _logger = logger;
    }

    public async Task<ContactResult> HandleAsync(ContactRequest request, CancellationToken cancellationToken = default)
    {
        var validationErrors = Validate(request);
        if (validationErrors.Count > 0)
        {
            return ContactResult.ValidationFailed(validationErrors);
        }

        _logger.LogInformation("Message from {Name} - {Email}", request.Name, request.Email);

        var message = new EmailMessage
        {
            To = RecipientEmail,
            From = FromAddress,
            Subject = $"New Contact Form Message from {request.Name}",
            Html = $"""
                <h2>New Contact Form Message</h2>
                <p><strong>Name:</strong> {request.Name}</p>
                <p><strong>Email:</strong> {request.Email}</p>
                <p><strong>Message:</strong><br/>{request.Message}</p>
                """,
        };

        var sendResult = await _emailSender.SendAsync(message, cancellationToken);

        return sendResult.ErrorType switch
        {
            EmailSendErrorType.None => ContactResult.Ok(),
            EmailSendErrorType.ConfigurationError => ContactResult.ConfigurationError(sendResult.Error!),
            _ => ContactResult.SendFailed(sendResult.Error ?? "Failed to send email."),
        };
    }

    private static List<string> Validate(ContactRequest request)
    {
        var context = new ValidationContext(request);
        var results = new List<ValidationResult>();
        Validator.TryValidateObject(request, context, results, validateAllProperties: true);
        return results.Select(r => r.ErrorMessage ?? "Invalid value").ToList();
    }
}
