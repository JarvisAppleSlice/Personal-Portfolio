using System.Net;
using ContactFunctionApp.Dtos;
using ContactFunctionApp.Services;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;

namespace ContactFunctionApp.Functions;

public class ContactFunction
{
    private readonly IContactService _contactService;
    private readonly ILogger<ContactFunction> _logger;

    public ContactFunction(IContactService contactService, ILogger<ContactFunction> logger)
    {
        _contactService = contactService;
        _logger = logger;
    }

    [Function("Contact")]
    public async Task<HttpResponseData> Run(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post")] HttpRequestData req)
    {
        var data = await req.ReadFromJsonAsync<ContactRequest>();

        if (data == null)
        {
            var bad = req.CreateResponse(HttpStatusCode.BadRequest);
            await bad.WriteStringAsync("Invalid request.");
            return bad;
        }

        var result = await _contactService.HandleAsync(data);

        switch (result.Status)
        {
            case ContactResultStatus.ValidationFailed:
                var validationError = req.CreateResponse(HttpStatusCode.BadRequest);
                await validationError.WriteAsJsonAsync(new { errors = result.Errors });
                return validationError;

            case ContactResultStatus.ConfigurationError:
                _logger.LogError("Contact request failed due to server configuration error.");
                var configError = req.CreateResponse(HttpStatusCode.InternalServerError);
                await configError.WriteStringAsync(result.Errors.FirstOrDefault() ?? "Server configuration error.");
                return configError;

            case ContactResultStatus.SendFailed:
                var sendError = req.CreateResponse(HttpStatusCode.BadGateway);
                await sendError.WriteStringAsync(result.Errors.FirstOrDefault() ?? "Failed to send email.");
                return sendError;

            default:
                var response = req.CreateResponse(HttpStatusCode.OK);
                await response.WriteStringAsync("Message sent successfully!");
                return response;
        }
    }
}
