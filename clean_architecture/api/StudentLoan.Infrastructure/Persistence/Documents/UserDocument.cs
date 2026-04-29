using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace StudentLoan.Infrastructure.Persistence.Documents;

/// <summary>
/// MongoDB-specific document model. Stays entirely inside Infrastructure.
/// Domain entities have zero knowledge of this class.
/// </summary>
[BsonIgnoreExtraElements]
internal sealed class UserDocument
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("userId")]       public string UserId { get; set; } = string.Empty;
    [BsonElement("firstName")]    public string FirstName { get; set; } = string.Empty;
    [BsonElement("middleName")]   public string? MiddleName { get; set; }
    [BsonElement("lastName")]     public string LastName { get; set; } = string.Empty;
    [BsonElement("suffix")]       public string? Suffix { get; set; }
    [BsonElement("email")]        public string Email { get; set; } = string.Empty;
    [BsonElement("dateOfBirth")]  public DateTime DateOfBirth { get; set; }
    [BsonElement("citizenshipStatus")] public string? CitizenshipStatus { get; set; }
    [BsonElement("phone")]        public PhoneDocument? Phone { get; set; }
    [BsonElement("address")]      public AddressDocument Address { get; set; } = new();
    [BsonElement("enrollmentInfo")] public EnrollmentDocument EnrollmentInfo { get; set; } = new();
    [BsonElement("accountStatus")] public string? AccountStatus { get; set; }
}

[BsonIgnoreExtraElements]
internal sealed class PhoneDocument
{
    [BsonElement("primary")] public string Primary { get; set; } = string.Empty;
}

[BsonIgnoreExtraElements]
internal sealed class AddressDocument
{
    [BsonElement("city")]  public string City { get; set; } = string.Empty;
    [BsonElement("state")] public string State { get; set; } = string.Empty;
}

[BsonIgnoreExtraElements]
internal sealed class EnrollmentDocument
{
    [BsonElement("schoolName")]        public string SchoolName { get; set; } = string.Empty;
    [BsonElement("enrollmentStatus")]  public string? EnrollmentStatus { get; set; }
    [BsonElement("degreeLevel")]       public string? DegreeLevel { get; set; }
    [BsonElement("programOfStudy")]    public string? ProgramOfStudy { get; set; }
}
