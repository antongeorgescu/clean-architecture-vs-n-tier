using StudentLoan.Models.DTOs;

namespace StudentLoan.Services.Interfaces;

public interface ILoanService
{
    Task<IEnumerable<LoanDto>> GetLoansByUserAsync(string userId);
}
