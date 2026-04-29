using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Domain.Repositories;

namespace StudentLoan.Application.UseCases.GetLoansByUser;

public sealed class GetLoansByUserHandler : IQueryHandler<GetLoansByUserQuery, IEnumerable<LoanDto>>
{
    private readonly ILoanRepository _loanRepository;

    public GetLoansByUserHandler(ILoanRepository loanRepository)
    {
        _loanRepository = loanRepository;
    }

    public async Task<IEnumerable<LoanDto>> HandleAsync(
        GetLoansByUserQuery query,
        CancellationToken cancellationToken = default)
    {
        var loans = await _loanRepository.GetByUserIdAsync(query.UserId, cancellationToken);

        return loans.Select(l => new LoanDto(
            LoanId: l.LoanId,
            UserId: l.UserId,
            ExternalLoanId: l.ExternalLoanId,
            LoanType: l.LoanType,
            LoanStatus: l.LoanStatus,
            LoanPurpose: l.LoanPurpose,
            PrincipalAmount: l.PrincipalAmount,
            CurrentBalance: l.CurrentBalance,
            InterestRate: l.InterestRate,
            InterestRateType: l.InterestRateType,
            LoanTermMonths: l.LoanTermMonths,
            MonthlyPaymentAmount: l.MonthlyPaymentAmount,
            DisbursementDate: l.DisbursementDate.ToString("yyyy-MM-dd"),
            FirstPaymentDueDate: l.FirstPaymentDueDate?.ToString("yyyy-MM-dd"),
            MaturityDate: l.MaturityDate.ToString("yyyy-MM-dd"),
            RepaymentPlan: l.RepaymentPlan,
            ServicerName: l.ServicerName,
            DaysDelinquent: l.DaysDelinquent
        ));
    }
}
