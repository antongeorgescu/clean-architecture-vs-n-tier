using StudentLoan.DataAccess.Repositories;
using StudentLoan.Models.DTOs;
using StudentLoan.Services.Interfaces;

namespace StudentLoan.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
    {
        var users = await _userRepository.GetAllAsync();

        return users.Select(u => new UserDto(
            UserId: u.UserId,
            FirstName: u.FirstName,
            MiddleName: u.MiddleName,
            LastName: u.LastName,
            Suffix: u.Suffix,
            Email: u.Email,
            DateOfBirth: u.DateOfBirth.ToString("yyyy-MM-dd"),
            CitizenshipStatus: u.CitizenshipStatus,
            PrimaryPhone: u.Phone?.Primary,
            City: u.Address.City,
            State: u.Address.State,
            SchoolName: u.EnrollmentInfo.SchoolName,
            EnrollmentStatus: u.EnrollmentInfo.EnrollmentStatus,
            DegreeLevel: u.EnrollmentInfo.DegreeLevel,
            ProgramOfStudy: u.EnrollmentInfo.ProgramOfStudy,
            AccountStatus: u.AccountStatus
        ));
    }
}
