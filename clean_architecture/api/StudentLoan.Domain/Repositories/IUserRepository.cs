using StudentLoan.Domain.Entities;

namespace StudentLoan.Domain.Repositories;

/// <summary>
/// Repository interface defined in the Domain layer.
/// Infrastructure implements it — Domain never depends on Infrastructure.
/// </summary>
public interface IUserRepository
{
    Task<IEnumerable<User>> GetAllAsync(CancellationToken cancellationToken = default);
}
