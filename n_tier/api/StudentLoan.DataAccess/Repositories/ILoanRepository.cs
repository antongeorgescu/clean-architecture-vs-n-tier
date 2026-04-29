using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public interface ILoanRepository
{
    Task<IEnumerable<Loan>> GetByUserIdAsync(string userId);
    Task<Loan?> GetByLoanIdAsync(string loanId);
}
