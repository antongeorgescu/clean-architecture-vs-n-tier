using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace StudentLoan.Models;

[BsonIgnoreExtraElements]
public class Payment
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("paymentId")]
    public string PaymentId { get; set; } = string.Empty;

    [BsonElement("loanId")]
    public string LoanId { get; set; } = string.Empty;

    [BsonElement("userId")]
    public string UserId { get; set; } = string.Empty;

    [BsonElement("transactionId")]
    public string? TransactionId { get; set; }

    [BsonElement("dueDate")]
    public DateTime DueDate { get; set; }

    [BsonElement("paymentDate")]
    public DateTime? PaymentDate { get; set; }

    [BsonElement("paymentStatus")]
    public string PaymentStatus { get; set; } = string.Empty;

    [BsonElement("paymentAmount")]
    public decimal PaymentAmount { get; set; }

    [BsonElement("scheduledPaymentAmount")]
    public decimal? ScheduledPaymentAmount { get; set; }

    [BsonElement("principalPaid")]
    public decimal? PrincipalPaid { get; set; }

    [BsonElement("interestPaid")]
    public decimal? InterestPaid { get; set; }

    [BsonElement("feesPaid")]
    public decimal? FeesPaid { get; set; }

    [BsonElement("paymentMethod")]
    public string? PaymentMethod { get; set; }

    [BsonElement("paymentSource")]
    public string? PaymentSource { get; set; }

    [BsonElement("isAutoPayment")]
    public bool? IsAutoPayment { get; set; }

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; }

    [BsonElement("updatedAt")]
    public DateTime UpdatedAt { get; set; }
}
