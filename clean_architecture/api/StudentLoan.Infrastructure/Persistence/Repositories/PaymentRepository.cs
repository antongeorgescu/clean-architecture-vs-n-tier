using MongoDB.Driver;
using StudentLoan.Domain.Entities;
using StudentLoan.Domain.Repositories;
using StudentLoan.Infrastructure.Persistence.Documents;

namespace StudentLoan.Infrastructure.Persistence.Repositories;

internal sealed class PaymentRepository : IPaymentRepository
{
    private readonly MongoDbContext _context;

    public PaymentRepository(MongoDbContext context) => _context = context;

    public async Task<IEnumerable<Payment>> GetByLoanIdAsync(
        string loanId,
        CancellationToken cancellationToken = default)
    {
        var docs = await _context.Payments
            .Find(p => p.LoanId == loanId)
            .SortBy(p => p.DueDate)
            .ToListAsync(cancellationToken);

        return docs.Select(ToEntity);
    }

    private static Payment ToEntity(PaymentDocument d) => new()
    {
        PaymentId              = d.PaymentId,
        LoanId                 = d.LoanId,
        TransactionId          = d.TransactionId,
        DueDate                = d.DueDate,
        PaymentDate            = d.PaymentDate,
        PaymentStatus          = d.PaymentStatus,
        PaymentAmount          = d.PaymentAmount,
        ScheduledPaymentAmount = d.ScheduledPaymentAmount,
        PrincipalPaid          = d.PrincipalPaid,
        InterestPaid           = d.InterestPaid,
        FeesPaid               = d.FeesPaid,
        PaymentMethod          = d.PaymentMethod,
        IsAutoPayment          = d.IsAutoPayment,
    };
}
