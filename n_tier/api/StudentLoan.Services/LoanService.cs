using StudentLoan.DataAccess.Repositories;
using StudentLoan.Models.DTOs;
using StudentLoan.Services.Interfaces;

namespace StudentLoan.Services;

public class LoanService : ILoanService
{
    private readonly ILoanRepository _loanRepository;

    public LoanService(ILoanRepository loanRepository)
    {
        _loanRepository = loanRepository;
    }

    public async Task<IEnumerable<LoanDto>> GetLoansByUserAsync(string userId)
    {
        var loans = await _loanRepository.GetByUserIdAsync(userId);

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
