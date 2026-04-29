using MongoDB.Driver;
using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public class LoanRepository : ILoanRepository
{
    private readonly IMongoCollection<Loan> _collection;

    public LoanRepository(MongoDbContext context)
    {
        _collection = context.Loans;
    }

    public async Task<IEnumerable<Loan>> GetByUserIdAsync(string userId)
    {
        return await _collection
            .Find(l => l.UserId == userId)
            .ToListAsync();
    }

    public async Task<Loan?> GetByLoanIdAsync(string loanId)
    {
        return await _collection
            .Find(l => l.LoanId == loanId)
            .FirstOrDefaultAsync();
    }
}
