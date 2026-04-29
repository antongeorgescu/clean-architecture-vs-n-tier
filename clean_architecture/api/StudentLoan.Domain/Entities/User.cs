namespace StudentLoan.Domain.Entities;

/// <summary>Pure domain entity — no persistence attributes, no external dependencies.</summary>
public sealed class User
{
    public string UserId { get; init; } = string.Empty;
    public string FirstName { get; init; } = string.Empty;
    public string? MiddleName { get; init; }
    public string LastName { get; init; } = string.Empty;
    public string? Suffix { get; init; }
    public string Email { get; init; } = string.Empty;
    public DateTime DateOfBirth { get; init; }
    public string? CitizenshipStatus { get; init; }
    public string? PrimaryPhone { get; init; }
    public string City { get; init; } = string.Empty;
    public string State { get; init; } = string.Empty;
    public string SchoolName { get; init; } = string.Empty;
    public string? EnrollmentStatus { get; init; }
    public string? DegreeLevel { get; init; }
    public string? ProgramOfStudy { get; init; }
    public string? AccountStatus { get; init; }
}
