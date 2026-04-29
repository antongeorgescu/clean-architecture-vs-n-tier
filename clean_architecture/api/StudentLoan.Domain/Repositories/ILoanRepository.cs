using StudentLoan.Domain.Entities;

namespace StudentLoan.Domain.Repositories;

public interface ILoanRepository
{
    Task<IEnumerable<Loan>> GetByUserIdAsync(string userId, CancellationToken cancellationToken = default);
}
