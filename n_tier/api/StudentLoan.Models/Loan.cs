using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace StudentLoan.Models;

[BsonIgnoreExtraElements]
public class Loan
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("loanId")]
    public string LoanId { get; set; } = string.Empty;

    [BsonElement("userId")]
    public string UserId { get; set; } = string.Empty;

    [BsonElement("externalLoanId")]
    public string? ExternalLoanId { get; set; }

    [BsonElement("loanType")]
    public string LoanType { get; set; } = string.Empty;

    [BsonElement("loanStatus")]
    public string LoanStatus { get; set; } = string.Empty;

    [BsonElement("loanPurpose")]
    public string? LoanPurpose { get; set; }

    [BsonElement("principalAmount")]
    public decimal PrincipalAmount { get; set; }

    [BsonElement("currentBalance")]
    public decimal? CurrentBalance { get; set; }

    [BsonElement("accruedInterest")]
    public decimal? AccruedInterest { get; set; }

    [BsonElement("interestRate")]
    public decimal InterestRate { get; set; }

    [BsonElement("interestRateType")]
    public string? InterestRateType { get; set; }

    [BsonElement("loanTermMonths")]
    public int LoanTermMonths { get; set; }

    [BsonElement("monthlyPaymentAmount")]
    public decimal? MonthlyPaymentAmount { get; set; }

    [BsonElement("disbursementDate")]
    public DateTime DisbursementDate { get; set; }

    [BsonElement("firstPaymentDueDate")]
    public DateTime? FirstPaymentDueDate { get; set; }

    [BsonElement("maturityDate")]
    public DateTime MaturityDate { get; set; }

    [BsonElement("schoolInfo")]
    public LoanSchoolInfo? SchoolInfo { get; set; }

    [BsonElement("repaymentPlan")]
    public string? RepaymentPlan { get; set; }

    [BsonElement("servicerName")]
    public string? ServicerName { get; set; }

    [BsonElement("daysDelinquent")]
    public int? DaysDelinquent { get; set; }

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; }

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; }
}

[BsonIgnoreExtraElements]
public class LoanSchoolInfo
{
    [BsonElement("schoolName")]
    public string? SchoolName { get; set; }

    [BsonElement("programOfStudy")]
    public string? ProgramOfStudy { get; set; }

    [BsonElement("academicYear")]
    public string? AcademicYear { get; set; }

    [BsonElement("semester")]
    public string? Semester { get; set; }
}
