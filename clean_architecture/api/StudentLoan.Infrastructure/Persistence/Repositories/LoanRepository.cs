using MongoDB.Driver;
using StudentLoan.Domain.Entities;
using StudentLoan.Domain.Repositories;
using StudentLoan.Infrastructure.Persistence.Documents;

namespace StudentLoan.Infrastructure.Persistence.Repositories;

internal sealed class LoanRepository : ILoanRepository
{
    private readonly MongoDbContext _context;

    public LoanRepository(MongoDbContext context) => _context = context;

    public async Task<IEnumerable<Loan>> GetByUserIdAsync(
        string userId,
        CancellationToken cancellationToken = default)
    {
        var docs = await _context.Loans
            .Find(l => l.UserId == userId)
            .ToListAsync(cancellationToken);

        return docs.Select(ToEntity);
    }

    private static Loan ToEntity(LoanDocument d) => new()
    {
        LoanId               = d.LoanId,
        UserId               = d.UserId,
        ExternalLoanId       = d.ExternalLoanId,
        LoanType             = d.LoanType,
        LoanStatus           = d.LoanStatus,
        LoanPurpose          = d.LoanPurpose,
        PrincipalAmount      = d.PrincipalAmount,
        CurrentBalance       = d.CurrentBalance,
        InterestRate         = d.InterestRate,
        InterestRateType     = d.InterestRateType,
        LoanTermMonths       = d.LoanTermMonths,
        MonthlyPaymentAmount = d.MonthlyPaymentAmount,
        DisbursementDate     = d.DisbursementDate,
        FirstPaymentDueDate  = d.FirstPaymentDueDate,
        MaturityDate         = d.MaturityDate,
        RepaymentPlan        = d.RepaymentPlan,
        ServicerName         = d.ServicerName,
        DaysDelinquent       = d.DaysDelinquent,
    };
}
