namespace StudentLoan.Domain.Entities;

public sealed class Payment
{
    public string PaymentId { get; init; } = string.Empty;
    public string LoanId { get; init; } = string.Empty;
    public string? TransactionId { get; init; }
    public DateTime DueDate { get; init; }
    public DateTime? PaymentDate { get; init; }
    public string PaymentStatus { get; init; } = string.Empty;
    public decimal PaymentAmount { get; init; }
    public decimal? ScheduledPaymentAmount { get; init; }
    public decimal? PrincipalPaid { get; init; }
    public decimal? InterestPaid { get; init; }
    public decimal? FeesPaid { get; init; }
    public string? PaymentMethod { get; init; }
    public bool? IsAutoPayment { get; init; }
}
