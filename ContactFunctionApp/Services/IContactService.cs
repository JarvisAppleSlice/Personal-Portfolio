using ContactFunctionApp.Dtos;

namespace ContactFunctionApp.Services;

public interface IContactService
{
    Task<ContactResult> HandleAsync(ContactRequest request, CancellationToken cancellationToken = default);
}
