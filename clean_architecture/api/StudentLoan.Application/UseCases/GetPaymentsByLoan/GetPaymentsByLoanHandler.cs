using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Domain.Repositories;

namespace StudentLoan.Application.UseCases.GetPaymentsByLoan;

public sealed class GetPaymentsByLoanHandler : IQueryHandler<GetPaymentsByLoanQuery, IEnumerable<PaymentDto>>
{
    private readonly IPaymentRepository _paymentRepository;

    public GetPaymentsByLoanHandler(IPaymentRepository paymentRepository)
    {
        _paymentRepository = paymentRepository;
    }

    public async Task<IEnumerable<PaymentDto>> HandleAsync(
        GetPaymentsByLoanQuery query,
        CancellationToken cancellationToken = default)
    {
        var payments = await _paymentRepository.GetByLoanIdAsync(query.LoanId, cancellationToken);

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
