All three layers are working:

- **MongoDB** → 3 users, loans, and payments seeded
- **.NET API** → `GET /api/users`, `/api/users/{id}/loans`, `/api/loans/{id}/payments` all responding correctly
- **Angular UI** → `http://localhost:4200` with the full drill-down: Users → Loans → Payments

For `N-Tier solution`, follow the startup sequence:
1. `.\start.ps1` in \data_store\mongodb\scripts\ — start MongoDB
2. `dotnet run` in \api\StudentLoan.Api — start the API
3. `npm start` in \ui — start the Angular dev server
4. browse to http://localhost:4200

For `Clean Architecture solution`, follow the startup sequence:
1. `.\start.ps1` in \data_store\mongodb\scripts\ — start MongoDB
2. `dotnet run` in \api\StudentLoan.Api — start the API
3. `npm start` in \ui — start the Angular dev server
4. browse to http://localhost:4201