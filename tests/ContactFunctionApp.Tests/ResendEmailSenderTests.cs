using System.Net;
using ContactFunctionApp.Infrastructure.Email;
using Microsoft.Extensions.Logging.Abstractions;

namespace ContactFunctionApp.Tests;

public class ResendEmailSenderTests : IDisposable
{
    private readonly string? _originalApiKey = Environment.GetEnvironmentVariable("RESEND_API_KEY");

    public void Dispose()
    {
        Environment.SetEnvironmentVariable("RESEND_API_KEY", _originalApiKey);
    }

    private static EmailMessage SampleMessage() => new()
    {
        To = "samuel.s.jarvis@gmail.com",
        From = "Portfolio Contact <onboarding@resend.dev>",
        Subject = "New Contact Form Message from Ada Lovelace",
        Html = "<p>Hello</p>",
    };

    [Fact]
    public async Task SendAsync_WithMissingApiKey_ReturnsConfigurationErrorWithoutCallingResend()
    {
        Environment.SetEnvironmentVariable("RESEND_API_KEY", null);
        var handler = new FakeHttpMessageHandler((_, _) => new HttpResponseMessage(HttpStatusCode.OK));
        var sender = new ResendEmailSender(new HttpClient(handler), NullLogger<ResendEmailSender>.Instance);

        var result = await sender.SendAsync(SampleMessage());

        Assert.False(result.Success);
        Assert.Equal(EmailSendErrorType.ConfigurationError, result.ErrorType);
        Assert.Equal(0, handler.CallCount);
    }

    [Fact]
    public async Task SendAsync_WithSuccessfulResponse_PostsExpectedRequestAndReturnsOk()
    {
        Environment.SetEnvironmentVariable("RESEND_API_KEY", "test-api-key");
        HttpRequestMessage? capturedRequest = null;
        string? capturedBody = null;

        var handler = new FakeHttpMessageHandler((request, body) =>
        {
            capturedRequest = request;
            capturedBody = body;
            return new HttpResponseMessage(HttpStatusCode.OK);
        });
        var sender = new ResendEmailSender(new HttpClient(handler), NullLogger<ResendEmailSender>.Instance);

        var result = await sender.SendAsync(SampleMessage());

        Assert.True(result.Success);
        Assert.Equal("https://api.resend.com/emails", capturedRequest!.RequestUri!.ToString());
        Assert.Equal("Bearer test-api-key", capturedRequest.Headers.Authorization!.ToString());
        Assert.Contains("samuel.s.jarvis@gmail.com", capturedBody);
        Assert.Contains("New Contact Form Message from Ada Lovelace", capturedBody);
    }

    [Fact]
    public async Task SendAsync_WhenResendReturnsFailure_ReturnsTransportError()
    {
        Environment.SetEnvironmentVariable("RESEND_API_KEY", "test-api-key");
        var handler = new FakeHttpMessageHandler((_, _) => new HttpResponseMessage(HttpStatusCode.BadRequest));
        var sender = new ResendEmailSender(new HttpClient(handler), NullLogger<ResendEmailSender>.Instance);

        var result = await sender.SendAsync(SampleMessage());

        Assert.False(result.Success);
        Assert.Equal(EmailSendErrorType.TransportError, result.ErrorType);
    }

    private sealed class FakeHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, string?, HttpResponseMessage> _respond;

        public int CallCount { get; private set; }

        public FakeHttpMessageHandler(Func<HttpRequestMessage, string?, HttpResponseMessage> respond)
        {
            _respond = respond;
        }

        protected override async Task<HttpResponseMessage> SendAsync(
            HttpRequestMessage request, CancellationToken cancellationToken)
        {
            CallCount++;
            var body = request.Content is null ? null : await request.Content.ReadAsStringAsync(cancellationToken);
            return _respond(request, body);
        }
    }
}
