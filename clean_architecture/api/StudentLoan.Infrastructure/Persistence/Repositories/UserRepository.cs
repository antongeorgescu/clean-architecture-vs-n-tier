using MongoDB.Driver;
using StudentLoan.Domain.Entities;
using StudentLoan.Domain.Repositories;
using StudentLoan.Infrastructure.Persistence.Documents;

namespace StudentLoan.Infrastructure.Persistence.Repositories;

/// <summary>
/// Implements the Domain repository interface.
/// Translates MongoDB documents → domain entities (mapping stays in Infrastructure).
/// </summary>
internal sealed class UserRepository : IUserRepository
{
    private readonly MongoDbContext _context;

    public UserRepository(MongoDbContext context) => _context = context;

    public async Task<IEnumerable<User>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var docs = await _context.Users
            .Find(_ => true)
            .ToListAsync(cancellationToken);

        return docs.Select(ToEntity);
    }

    private static User ToEntity(UserDocument d) => new()
    {
        UserId           = d.UserId,
        FirstName        = d.FirstName,
        MiddleName       = d.MiddleName,
        LastName         = d.LastName,
        Suffix           = d.Suffix,
        Email            = d.Email,
        DateOfBirth      = d.DateOfBirth,
        CitizenshipStatus = d.CitizenshipStatus,
        PrimaryPhone     = d.Phone?.Primary,
        City             = d.Address.City,
        State            = d.Address.State,
        SchoolName       = d.EnrollmentInfo.SchoolName,
        EnrollmentStatus = d.EnrollmentInfo.EnrollmentStatus,
        DegreeLevel      = d.EnrollmentInfo.DegreeLevel,
        ProgramOfStudy   = d.EnrollmentInfo.ProgramOfStudy,
        AccountStatus    = d.AccountStatus,
    };
}
