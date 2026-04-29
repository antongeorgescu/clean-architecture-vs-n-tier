using StudentLoan.Models.DTOs;

namespace StudentLoan.Services.Interfaces;

public interface IPaymentService
{
    Task<IEnumerable<PaymentDto>> GetPaymentsByLoanAsync(string loanId);
}
