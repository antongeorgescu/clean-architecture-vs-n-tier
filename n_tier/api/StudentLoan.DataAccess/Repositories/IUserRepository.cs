using StudentLoan.Models;

namespace StudentLoan.DataAccess.Repositories;

public interface IUserRepository
{
    Task<IEnumerable<User>> GetAllAsync();
    Task<User?> GetByUserIdAsync(string userId);
}
