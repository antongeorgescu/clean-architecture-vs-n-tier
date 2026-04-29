namespace StudentLoan.Application.DTOs;

public record UserDto(
    string UserId,
    string FirstName,
    string? MiddleName,
    string LastName,
    string? Suffix,
    string Email,
    string DateOfBirth,
    string? CitizenshipStatus,
    string? PrimaryPhone,
    string City,
    string State,
    string SchoolName,
    string? EnrollmentStatus,
    string? DegreeLevel,
    string? ProgramOfStudy,
    string? AccountStatus
);

public record LoanDto(
    string LoanId,
    string UserId,
    string? ExternalLoanId,
    string LoanType,
    string LoanStatus,
    string? LoanPurpose,
    decimal PrincipalAmount,
    decimal? CurrentBalance,
    decimal InterestRate,
    string? InterestRateType,
    int LoanTermMonths,
    decimal? MonthlyPaymentAmount,
    string DisbursementDate,
    string? FirstPaymentDueDate,
    string MaturityDate,
    string? RepaymentPlan,
    string? ServicerName,
    int? DaysDelinquent
);

public record PaymentDto(
    string PaymentId,
    string LoanId,
    string? TransactionId,
    string DueDate,
    string? PaymentDate,
    string PaymentStatus,
    decimal PaymentAmount,
    decimal? ScheduledPaymentAmount,
    decimal? PrincipalPaid,
    decimal? InterestPaid,
    decimal? FeesPaid,
    string? PaymentMethod,
    bool? IsAutoPayment
);
