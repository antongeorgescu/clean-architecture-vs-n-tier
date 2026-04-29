using MongoDB.Driver;
using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public class PaymentRepository : IPaymentRepository
{
    private readonly IMongoCollection<Payment> _collection;

    public PaymentRepository(MongoDbContext context)
    {
        _collection = context.Payments;
    }

    public async Task<IEnumerable<Payment>> GetByLoanIdAsync(string loanId)
    {
        return await _collection
            .Find(p => p.LoanId == loanId)
            .SortBy(p => p.DueDate)
            .ToListAsync();
    }
}
