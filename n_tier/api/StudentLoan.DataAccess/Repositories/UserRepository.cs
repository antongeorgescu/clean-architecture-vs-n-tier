using MongoDB.Driver;
using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public class UserRepository : IUserRepository
{
    private readonly IMongoCollection<User> _collection;

    public UserRepository(MongoDbContext context)
    {
        _collection = context.Users;
    }

    public async Task<IEnumerable<User>> GetAllAsync()
    {
        return await _collection.Find(_ => true).ToListAsync();
    }

    public async Task<User?> GetByUserIdAsync(string userId)
    {
        return await _collection
            .Find(u => u.UserId == userId)
            .FirstOrDefaultAsync();
    }
}
