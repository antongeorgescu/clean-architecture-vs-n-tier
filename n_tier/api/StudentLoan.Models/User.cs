using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace StudentLoan.Models;

[BsonIgnoreExtraElements]
public class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("userId")]
    public string UserId { get; set; } = string.Empty;

    [BsonElement("firstName")]
    public string FirstName { get; set; } = string.Empty;

    [BsonElement("middleName")]
    public string? MiddleName { get; set; }

    [BsonElement("lastName")]
    public string LastName { get; set; } = string.Empty;

    [BsonElement("suffix")]
    public string? Suffix { get; set; }

    [BsonElement("email")]
    public string Email { get; set; } = string.Empty;

    [BsonElement("dateOfBirth")]
    public DateTime DateOfBirth { get; set; }

    [BsonElement("citizenshipStatus")]
    public string? CitizenshipStatus { get; set; }

    [BsonElement("phone")]
    public PhoneInfo? Phone { get; set; }

    [BsonElement("address")]
    public Address Address { get; set; } = new();

    [BsonElement("enrollmentInfo")]
    public EnrollmentInfo EnrollmentInfo { get; set; } = new();

    [BsonElement("accountStatus")]
    public string? AccountStatus { get; set; }

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; }

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; }
}

[BsonIgnoreExtraElements]
public class PhoneInfo
{
    [BsonElement("primary")]
    public string Primary { get; set; } = string.Empty;

    [BsonElement("secondary")]
    public string? Secondary { get; set; }
}

[BsonIgnoreExtraElements]
public class Address
{
    [BsonElement("street")]
    public string Street { get; set; } = string.Empty;

    [BsonElement("street2")]
    public string? Street2 { get; set; }

    [BsonElement("city")]
    public string City { get; set; } = string.Empty;

    [BsonElement("state")]
    public string State { get; set; } = string.Empty;

    [BsonElement("zip")]
    public string Zip { get; set; } = string.Empty;

    [BsonElement("country")]
    public string Country { get; set; } = string.Empty;
}

[BsonIgnoreExtraElements]
public class EnrollmentInfo
{
    [BsonElement("schoolName")]
    public string SchoolName { get; set; } = string.Empty;

    [BsonElement("programOfStudy")]
    public string? ProgramOfStudy { get; set; }

    [BsonElement("degreeLevel")]
    public string? DegreeLevel { get; set; }

    [BsonElement("enrollmentStatus")]
    public string? EnrollmentStatus { get; set; }

    [BsonElement("expectedGraduationDate")]
    public DateTime? ExpectedGraduationDate { get; set; }
}
