using ContactFunctionApp.Dtos;
using ContactFunctionApp.Infrastructure.Email;
using ContactFunctionApp.Services;
using Microsoft.Extensions.Logging.Abstractions;
using Moq;

namespace ContactFunctionApp.Tests;

public class ContactServiceTests
{
    private static ContactRequest ValidRequest() => new()
    {
        Name = "Ada Lovelace",
        Email = "ada@example.com",
        Message = "Hello, I'd like to connect.",
    };

    [Fact]
    public async Task HandleAsync_WithValidRequest_SendsEmailAndReturnsSuccess()
    {
        var emailSender = new Mock<IEmailSender>();
        emailSender
            .Setup(s => s.SendAsync(It.IsAny<EmailMessage>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync(EmailSendResult.Ok());

        var service = new ContactService(emailSender.Object, NullLogger<ContactService>.Instance);

        var result = await service.HandleAsync(ValidRequest());

        Assert.Equal(ContactResultStatus.Success, result.Status);
        emailSender.Verify(
            s => s.SendAsync(
                It.Is<EmailMessage>(m => m.To == "samuel.s.jarvis@gmail.com" && m.Subject.Contains("Ada Lovelace")),
                It.IsAny<CancellationToken>()),
            Times.Once);
    }

    [Fact]
    public async Task HandleAsync_WithInvalidRequest_ReturnsValidationFailedAndNeverSendsEmail()
    {
        var emailSender = new Mock<IEmailSender>();
        var service = new ContactService(emailSender.Object, NullLogger<ContactService>.Instance);

        var invalidRequest = new ContactRequest { Name = "A", Email = "a@b.co", Message = "hi" };

        var result = await service.HandleAsync(invalidRequest);

        Assert.Equal(ContactResultStatus.ValidationFailed, result.Status);
        Assert.NotEmpty(result.Errors);
        emailSender.Verify(
            s => s.SendAsync(It.IsAny<EmailMessage>(), It.IsAny<CancellationToken>()),
            Times.Never);
    }

    [Fact]
    public async Task HandleAsync_WhenEmailSenderReportsConfigurationError_ReturnsConfigurationError()
    {
        var emailSender = new Mock<IEmailSender>();
        emailSender
            .Setup(s => s.SendAsync(It.IsAny<EmailMessage>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync(EmailSendResult.ConfigurationError("Server configuration error."));

        var service = new ContactService(emailSender.Object, NullLogger<ContactService>.Instance);

        var result = await service.HandleAsync(ValidRequest());

        Assert.Equal(ContactResultStatus.ConfigurationError, result.Status);
    }

    [Fact]
    public async Task HandleAsync_WhenEmailSenderReportsTransportError_ReturnsSendFailed()
    {
        var emailSender = new Mock<IEmailSender>();
        emailSender
            .Setup(s => s.SendAsync(It.IsAny<EmailMessage>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync(EmailSendResult.TransportError("Failed to send email."));

        var service = new ContactService(emailSender.Object, NullLogger<ContactService>.Instance);

        var result = await service.HandleAsync(ValidRequest());

        Assert.Equal(ContactResultStatus.SendFailed, result.Status);
    }
}
