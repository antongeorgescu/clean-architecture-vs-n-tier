using StudentLoan.Models.DTOs;

namespace StudentLoan.Services.Interfaces;

public interface IUserService
{
    Task<IEnumerable<UserDto>> GetAllUsersAsync();
}
