using System.Net.Http.Json;
using Microsoft.Extensions.Logging;

namespace ContactFunctionApp.Infrastructure.Email;

public class ResendEmailSender : IEmailSender
{
    private const string ResendApiUrl = "https://api.resend.com/emails";

    private readonly HttpClient _httpClient;
    private readonly ILogger<ResendEmailSender> _logger;

    public ResendEmailSender(HttpClient httpClient, ILogger<ResendEmailSender> logger)
    {
        _httpClient = httpClient;
        _logger = logger;
    }

    public async Task<EmailSendResult> SendAsync(EmailMessage message, CancellationToken cancellationToken = default)
    {
        var apiKey = Environment.GetEnvironmentVariable("RESEND_API_KEY");

        if (string.IsNullOrWhiteSpace(apiKey))
        {
            _logger.LogError("RESEND_API_KEY is missing.");
            return EmailSendResult.ConfigurationError("Server configuration error.");
        }

        var payload = new
        {
            from = message.From,
            to = new[] { message.To },
            subject = message.Subject,
            html = message.Html,
        };

        var request = new HttpRequestMessage(HttpMethod.Post, ResendApiUrl)
        {
            Content = JsonContent.Create(payload),
        };
        request.Headers.Add("Authorization", $"Bearer {apiKey}");

        var response = await _httpClient.SendAsync(request, cancellationToken);
        var responseBody = await response.Content.ReadAsStringAsync(cancellationToken);

        _logger.LogInformation("RESEND STATUS: {StatusCode}", response.StatusCode);

        if (!response.IsSuccessStatusCode)
        {
            _logger.LogError("Failed to send email: {Response}", responseBody);
            return EmailSendResult.TransportError("Failed to send email.");
        }

        return EmailSendResult.Ok();
    }
}
