using Microsoft.Extensions.Options;
using MongoDB.Driver;
using StudentLoan.Infrastructure.Persistence.Documents;
using StudentLoan.Infrastructure.Persistence.Settings;

namespace StudentLoan.Infrastructure.Persistence;

internal sealed class MongoDbContext
{
    private readonly IMongoDatabase _database;

    public MongoDbContext(IOptions<MongoDbSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        _database = client.GetDatabase(settings.Value.DatabaseName);
    }

    public IMongoCollection<UserDocument>    Users    => _database.GetCollection<UserDocument>("users");
    public IMongoCollection<LoanDocument>    Loans    => _database.GetCollection<LoanDocument>("loans");
    public IMongoCollection<PaymentDocument> Payments => _database.GetCollection<PaymentDocument>("payments");
}
