namespace StudentLoan.DataAccess.Settings;

public class MongoDbSettings
{
    public string ConnectionString { get; set; } = string.Empty;
    public string DatabaseName { get; set; } = string.Empty;
    public string UsersCollection { get; set; } = "users";
    public string LoansCollection { get; set; } = "loans";
    public string PaymentsCollection { get; set; } = "payments";
}
