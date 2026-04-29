using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Domain.Repositories;

namespace StudentLoan.Application.UseCases.GetAllUsers;

/// <summary>
/// Use case handler: orchestrates the domain repository to fulfil the query.
/// Maps domain entities → DTOs here so the API layer receives pure data contracts.
/// </summary>
public sealed class GetAllUsersHandler : IQueryHandler<GetAllUsersQuery, IEnumerable<UserDto>>
{
    private readonly IUserRepository _userRepository;

    public GetAllUsersHandler(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<IEnumerable<UserDto>> HandleAsync(
        GetAllUsersQuery query,
        CancellationToken cancellationToken = default)
    {
        var users = await _userRepository.GetAllAsync(cancellationToken);

        return users.Select(u => new UserDto(
            UserId: u.UserId,
            FirstName: u.FirstName,
            MiddleName: u.MiddleName,
            LastName: u.LastName,
            Suffix: u.Suffix,
            Email: u.Email,
            DateOfBirth: u.DateOfBirth.ToString("yyyy-MM-dd"),
            CitizenshipStatus: u.CitizenshipStatus,
            PrimaryPhone: u.PrimaryPhone,
            City: u.City,
            State: u.State,
            SchoolName: u.SchoolName,
            EnrollmentStatus: u.EnrollmentStatus,
            DegreeLevel: u.DegreeLevel,
            ProgramOfStudy: u.ProgramOfStudy,
            AccountStatus: u.AccountStatus
        ));
    }
}
