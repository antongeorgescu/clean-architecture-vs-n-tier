using StudentLoan.Domain.Entities;

namespace StudentLoan.Domain.Repositories;

public interface IPaymentRepository
{
    Task<IEnumerable<Payment>> GetByLoanIdAsync(string loanId, CancellationToken cancellationToken = default);
}
