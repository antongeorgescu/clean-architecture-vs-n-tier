using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public interface IPaymentRepository
{
    Task<IEnumerable<Payment>> GetByLoanIdAsync(string loanId);
}
