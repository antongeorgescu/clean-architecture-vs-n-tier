namespace StudentLoan.Domain.Entities;

public sealed class Loan
{
    public string LoanId { get; init; } = string.Empty;
    public string UserId { get; init; } = string.Empty;
    public string? ExternalLoanId { get; init; }
    public string LoanType { get; init; } = string.Empty;
    public string LoanStatus { get; init; } = string.Empty;
    public string? LoanPurpose { get; init; }
    public decimal PrincipalAmount { get; init; }
    public decimal? CurrentBalance { get; init; }
    public decimal InterestRate { get; init; }
    public string? InterestRateType { get; init; }
    public int LoanTermMonths { get; init; }
    public decimal? MonthlyPaymentAmount { get; init; }
    public DateTime DisbursementDate { get; init; }
    public DateTime? FirstPaymentDueDate { get; init; }
    public DateTime MaturityDate { get; init; }
    public string? RepaymentPlan { get; init; }
    public string? ServicerName { get; init; }
    public int? DaysDelinquent { get; init; }
}
