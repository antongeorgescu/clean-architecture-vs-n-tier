using StudentLoan.DataAccess.Repositories;
using StudentLoan.Models.DTOs;
using StudentLoan.Services.Interfaces;

namespace StudentLoan.Services;

public class PaymentService : IPaymentService
{
    private readonly IPaymentRepository _paymentRepository;

    public PaymentService(IPaymentRepository paymentRepository)
    {
        _paymentRepository = paymentRepository;
    }

    public async Task<IEnumerable<PaymentDto>> GetPaymentsByLoanAsync(string loanId)
    {
        var payments = await _paymentRepository.GetByLoanIdAsync(loanId);

        return payments.Select(p => new PaymentDto(
            PaymentId: p.PaymentId,
            LoanId: p.LoanId,
            TransactionId: p.TransactionId,
            DueDate: p.DueDate.ToString("yyyy-MM-dd"),
            PaymentDate: p.PaymentDate?.ToString("yyyy-MM-dd"),
            PaymentStatus: p.PaymentStatus,
            PaymentAmount: p.PaymentAmount,
            ScheduledPaymentAmount: p.ScheduledPaymentAmount,
            PrincipalPaid: p.PrincipalPaid,
            InterestPaid: p.InterestPaid,
            FeesPaid: p.FeesPaid,
            PaymentMethod: p.PaymentMethod,
            IsAutoPayment: p.IsAutoPayment
        ));
    }
}
