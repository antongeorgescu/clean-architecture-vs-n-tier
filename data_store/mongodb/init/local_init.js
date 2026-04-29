// =============================================================================
// Student Loan — Local MongoDB Initialisation (no Docker, no auth required)
// Run via setup.ps1 or manually:
//   mongosh "mongodb://localhost:27017" init/local_init.js
// =============================================================================

db = db.getSiblingDB("studentloan_db");

// ===========================================================================
// 1. USERS COLLECTION
// ===========================================================================
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "User",
      required: [
        "userId", "firstName", "lastName", "dateOfBirth",
        "email", "ssn", "address", "enrollmentInfo", "createdAt", "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "string" },
        firstName: { bsonType: "string", maxLength: 100 },
        middleName: { bsonType: "string", maxLength: 100 },
        lastName: { bsonType: "string", maxLength: 100 },
        suffix: { bsonType: "string", enum: ["Jr.", "Sr.", "II", "III", "IV", ""] },
        dateOfBirth: { bsonType: "date" },
        ssn: { bsonType: "string", pattern: "^[0-9]{3}-[0-9]{2}-[0-9]{4}$" },
        citizenshipStatus: {
          bsonType: "string",
          enum: ["US_CITIZEN", "PERMANENT_RESIDENT", "ELIGIBLE_NON_CITIZEN", "OTHER"],
        },
        email: { bsonType: "string", pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" },
        phone: {
          bsonType: "object",
          required: ["primary"],
          properties: {
            primary: { bsonType: "string" },
            secondary: { bsonType: "string" },
          },
        },
        address: {
          bsonType: "object",
          required: ["street", "city", "state", "zip", "country"],
          properties: {
            street: { bsonType: "string" },
            street2: { bsonType: "string" },
            city: { bsonType: "string" },
            state: { bsonType: "string", maxLength: 2 },
            zip: { bsonType: "string", pattern: "^[0-9]{5}(-[0-9]{4})?$" },
            country: { bsonType: "string", maxLength: 2 },
          },
        },
        enrollmentInfo: {
          bsonType: "object",
          required: ["schoolName", "schoolOpeId", "enrollmentStatus"],
          properties: {
            schoolName: { bsonType: "string" },
            schoolOpeId: { bsonType: "string" },
            campusCode: { bsonType: "string" },
            programOfStudy: { bsonType: "string" },
            degreeLevel: {
              bsonType: "string",
              enum: ["UNDERGRADUATE", "GRADUATE", "DOCTORAL", "CERTIFICATE", "PROFESSIONAL", "OTHER"],
            },
            enrollmentStatus: {
              bsonType: "string",
              enum: ["FULL_TIME", "HALF_TIME", "LESS_THAN_HALF_TIME", "GRADUATED", "WITHDRAWN", "NOT_ENROLLED"],
            },
            enrollmentStartDate: { bsonType: "date" },
            expectedGraduationDate: { bsonType: "date" },
            actualGraduationDate: { bsonType: "date" },
          },
        },
        financialProfile: {
          bsonType: "object",
          properties: {
            creditScore: { bsonType: "int", minimum: 300, maximum: 850 },
            creditScoreDate: { bsonType: "date" },
            creditBureau: { bsonType: "string", enum: ["EQUIFAX", "EXPERIAN", "TRANSUNION"] },
            annualIncome: { bsonType: "double", minimum: 0 },
            employmentStatus: {
              bsonType: "string",
              enum: ["EMPLOYED_FULL_TIME", "EMPLOYED_PART_TIME", "SELF_EMPLOYED", "UNEMPLOYED", "STUDENT", "RETIRED"],
            },
            employer: { bsonType: "string" },
            dependents: { bsonType: "int", minimum: 0 },
            familySize: { bsonType: "int", minimum: 1 },
          },
        },
        federalAid: {
          bsonType: "object",
          properties: {
            fafsaCompletionYear: { bsonType: "string" },
            studentAidIndex: { bsonType: "double" },
            pellGrantEligible: { bsonType: "bool" },
            dependencyStatus: { bsonType: "string", enum: ["DEPENDENT", "INDEPENDENT"] },
          },
        },
        accountStatus: {
          bsonType: "string",
          enum: ["ACTIVE", "SUSPENDED", "CLOSED", "DECEASED"],
        },
        marketingOptIn: { bsonType: "bool" },
        electronicConsent: { bsonType: "bool" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
        createdBy: { bsonType: "string" },
        updatedBy: { bsonType: "string" },
        version: { bsonType: "int", minimum: 1 },
      },
    },
  },
  validationLevel: "moderate",
  validationAction: "warn",
});

db.users.createIndex({ userId: 1 }, { unique: true, name: "uidx_users_userId" });
db.users.createIndex({ email: 1 }, { unique: true, name: "uidx_users_email" });
db.users.createIndex({ ssn: 1 }, { unique: true, name: "uidx_users_ssn" });
db.users.createIndex(
  { "enrollmentInfo.schoolOpeId": 1, "enrollmentInfo.enrollmentStatus": 1 },
  { name: "idx_users_school_enrollment" }
);
db.users.createIndex({ accountStatus: 1 }, { name: "idx_users_accountStatus" });
db.users.createIndex({ lastName: 1, firstName: 1 }, { name: "idx_users_name" });

print("✔  Collection 'users' ready.");

// ===========================================================================
// 2. LOANS COLLECTION
// ===========================================================================
db.createCollection("loans", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Loan",
      required: [
        "loanId", "userId", "loanType", "loanStatus", "principalAmount",
        "interestRate", "loanTermMonths", "disbursementDate", "firstPaymentDueDate",
        "maturityDate", "schoolInfo", "repaymentPlan", "createdAt", "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },
        loanId: { bsonType: "string" },
        userId: { bsonType: "string" },
        cosignerId: { bsonType: "string" },
        externalLoanId: { bsonType: "string" },
        loanType: {
          bsonType: "string",
          enum: [
            "DIRECT_SUBSIDIZED", "DIRECT_UNSUBSIDIZED", "DIRECT_PLUS_PARENT",
            "DIRECT_PLUS_GRAD", "DIRECT_CONSOLIDATION", "PRIVATE", "REFINANCED",
          ],
        },
        loanStatus: {
          bsonType: "string",
          enum: [
            "PENDING_APPROVAL", "APPROVED", "DISBURSED", "IN_SCHOOL", "GRACE_PERIOD",
            "IN_REPAYMENT", "DEFERRED", "FORBEARANCE", "PAID_OFF", "DEFAULTED",
            "CHARGED_OFF", "CANCELLED",
          ],
        },
        loanPurpose: {
          bsonType: "string",
          enum: ["TUITION", "HOUSING", "BOOKS_SUPPLIES", "LIVING_EXPENSES", "OTHER"],
        },
        principalAmount: { bsonType: "double", minimum: 0 },
        currentBalance: { bsonType: "double", minimum: 0 },
        accruedInterest: { bsonType: "double", minimum: 0 },
        capitalisedInterest: { bsonType: "double", minimum: 0 },
        interestRate: { bsonType: "double", minimum: 0, maximum: 100 },
        interestRateType: { bsonType: "string", enum: ["FIXED", "VARIABLE"] },
        originationFee: { bsonType: "double", minimum: 0 },
        originationFeeRate: { bsonType: "double", minimum: 0 },
        loanTermMonths: { bsonType: "int", minimum: 1 },
        monthlyPaymentAmount: { bsonType: "double", minimum: 0 },
        applicationDate: { bsonType: "date" },
        approvalDate: { bsonType: "date" },
        disbursementDate: { bsonType: "date" },
        academicPeriodStart: { bsonType: "date" },
        academicPeriodEnd: { bsonType: "date" },
        gracePeriodEndDate: { bsonType: "date" },
        firstPaymentDueDate: { bsonType: "date" },
        repaymentStartDate: { bsonType: "date" },
        maturityDate: { bsonType: "date" },
        lastPaymentDate: { bsonType: "date" },
        paidOffDate: { bsonType: "date" },
        schoolInfo: {
          bsonType: "object",
          required: ["schoolName", "schoolOpeId", "academicYear"],
          properties: {
            schoolName: { bsonType: "string" },
            schoolOpeId: { bsonType: "string" },
            programOfStudy: { bsonType: "string" },
            academicYear: { bsonType: "string", pattern: "^[0-9]{4}-[0-9]{4}$" },
            semester: { bsonType: "string", enum: ["FALL", "SPRING", "SUMMER", "ANNUAL"] },
          },
        },
        repaymentPlan: {
          bsonType: "string",
          enum: [
            "STANDARD_10_YEAR", "GRADUATED", "EXTENDED_FIXED", "EXTENDED_GRADUATED",
            "INCOME_BASED_IBR", "PAY_AS_YOU_EARN_PAYE", "REVISED_PAY_AS_YOU_EARN_REPAYE",
            "INCOME_CONTINGENT_ICR", "SAVING_ON_VALUABLE_EDUCATION_SAVE",
          ],
        },
        autoPayEnrolled: { bsonType: "bool" },
        autoPayDiscountRate: { bsonType: "double" },
        deferment: {
          bsonType: "object",
          properties: {
            isActive: { bsonType: "bool" },
            type: {
              bsonType: "string",
              enum: ["IN_SCHOOL", "GRADUATE_FELLOWSHIP", "REHABILITATION", "MILITARY", "UNEMPLOYMENT", "ECONOMIC_HARDSHIP", "OTHER"],
            },
            startDate: { bsonType: "date" },
            endDate: { bsonType: "date" },
            approvedBy: { bsonType: "string" },
          },
        },
        forbearance: {
          bsonType: "object",
          properties: {
            isActive: { bsonType: "bool" },
            type: {
              bsonType: "string",
              enum: ["MANDATORY", "GENERAL", "DISASTER", "ADMINISTRATIVE", "COVID"],
            },
            startDate: { bsonType: "date" },
            endDate: { bsonType: "date" },
            approvedBy: { bsonType: "string" },
          },
        },
        forgivenessProgram: {
          bsonType: "string",
          enum: [
            "PUBLIC_SERVICE_LOAN_FORGIVENESS", "TEACHER_LOAN_FORGIVENESS",
            "TOTAL_PERMANENT_DISABILITY", "BORROWER_DEFENSE", "CLOSED_SCHOOL",
            "DEATH_DISCHARGE", "NONE",
          ],
        },
        forgivenessProgramEnrollDate: { bsonType: "date" },
        qualifyingPaymentsCount: { bsonType: "int", minimum: 0 },
        servicerName: { bsonType: "string" },
        servicerAccountNumber: { bsonType: "string" },
        daysDelinquent: { bsonType: "int", minimum: 0 },
        defaultDate: { bsonType: "date" },
        totalLateFeesPaid: { bsonType: "double", minimum: 0 },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
        createdBy: { bsonType: "string" },
        updatedBy: { bsonType: "string" },
        version: { bsonType: "int", minimum: 1 },
      },
    },
  },
  validationLevel: "moderate",
  validationAction: "warn",
});

db.loans.createIndex({ loanId: 1 }, { unique: true, name: "uidx_loans_loanId" });
db.loans.createIndex({ userId: 1 }, { name: "idx_loans_userId" });
db.loans.createIndex({ cosignerId: 1 }, { name: "idx_loans_cosignerId", sparse: true });
db.loans.createIndex({ loanStatus: 1 }, { name: "idx_loans_loanStatus" });
db.loans.createIndex({ loanType: 1 }, { name: "idx_loans_loanType" });
db.loans.createIndex({ userId: 1, loanStatus: 1 }, { name: "idx_loans_userId_status" });
db.loans.createIndex(
  { "schoolInfo.schoolOpeId": 1, "schoolInfo.academicYear": 1 },
  { name: "idx_loans_school_year" }
);
db.loans.createIndex({ maturityDate: 1 }, { name: "idx_loans_maturityDate" });
db.loans.createIndex({ daysDelinquent: 1 }, { name: "idx_loans_daysDelinquent" });

print("✔  Collection 'loans' ready.");

// ===========================================================================
// 3. PAYMENTS COLLECTION
// ===========================================================================
db.createCollection("payments", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Payment",
      required: [
        "paymentId", "loanId", "userId", "dueDate",
        "paymentStatus", "paymentAmount", "createdAt", "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },
        paymentId: { bsonType: "string" },
        loanId: { bsonType: "string" },
        userId: { bsonType: "string" },
        transactionId: { bsonType: "string" },
        batchId: { bsonType: "string" },
        reversalOfPaymentId: { bsonType: "string" },
        paymentAmount: { bsonType: "double", minimum: 0 },
        scheduledPaymentAmount: { bsonType: "double", minimum: 0 },
        principalPaid: { bsonType: "double", minimum: 0 },
        interestPaid: { bsonType: "double", minimum: 0 },
        feesPaid: { bsonType: "double", minimum: 0 },
        lateFeeWaived: { bsonType: "double", minimum: 0 },
        overpaymentAmount: { bsonType: "double", minimum: 0 },
        dueDate: { bsonType: "date" },
        paymentDate: { bsonType: "date" },
        effectiveDate: { bsonType: "date" },
        postedDate: { bsonType: "date" },
        reversalDate: { bsonType: "date" },
        paymentStatus: {
          bsonType: "string",
          enum: [
            "SCHEDULED", "PENDING", "PROCESSING", "COMPLETED", "FAILED",
            "RETURNED", "REVERSED", "CANCELLED", "REFUNDED",
          ],
        },
        failureReason: {
          bsonType: "string",
          enum: [
            "INSUFFICIENT_FUNDS", "INVALID_ACCOUNT", "ACCOUNT_CLOSED",
            "PAYMENT_STOPPED", "UNAUTHORISED", "TECHNICAL_ERROR", "OTHER",
          ],
        },
        returnCode: { bsonType: "string" },
        paymentMethod: {
          bsonType: "string",
          enum: [
            "ACH_AUTO_PAY", "ACH_MANUAL", "CREDIT_CARD", "DEBIT_CARD", "CHECK",
            "MONEY_ORDER", "WIRE_TRANSFER", "ONLINE_PORTAL", "MOBILE_APP",
            "IVR_PHONE", "MAIL", "EMPLOYER_PAYROLL",
          ],
        },
        paymentSource: {
          bsonType: "string",
          enum: ["AUTO_PAY", "MANUAL", "EMPLOYER", "THIRD_PARTY", "SYSTEM"],
        },
        bankAccount: {
          bsonType: "object",
          properties: {
            bankName: { bsonType: "string" },
            accountType: { bsonType: "string", enum: ["CHECKING", "SAVINGS"] },
            last4: { bsonType: "string", pattern: "^[0-9]{4}$" },
            routingLast4: { bsonType: "string", pattern: "^[0-9]{4}$" },
          },
        },
        remainingPrincipalBalance: { bsonType: "double", minimum: 0 },
        remainingAccruedInterest: { bsonType: "double", minimum: 0 },
        daysLate: { bsonType: "int", minimum: 0 },
        lateFeeCharged: { bsonType: "double", minimum: 0 },
        confirmationNumber: { bsonType: "string" },
        notificationSent: { bsonType: "bool" },
        notificationChannel: {
          bsonType: "string",
          enum: ["EMAIL", "SMS", "PUSH", "NONE"],
        },
        notes: { bsonType: "string", maxLength: 500 },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
        createdBy: { bsonType: "string" },
        updatedBy: { bsonType: "string" },
        version: { bsonType: "int", minimum: 1 },
      },
    },
  },
  validationLevel: "moderate",
  validationAction: "warn",
});

db.payments.createIndex({ paymentId: 1 }, { unique: true, name: "uidx_payments_paymentId" });
db.payments.createIndex({ loanId: 1 }, { name: "idx_payments_loanId" });
db.payments.createIndex({ userId: 1 }, { name: "idx_payments_userId" });
db.payments.createIndex({ transactionId: 1 }, { sparse: true, name: "idx_payments_transactionId" });
db.payments.createIndex({ paymentStatus: 1 }, { name: "idx_payments_status" });
db.payments.createIndex({ dueDate: 1 }, { name: "idx_payments_dueDate" });
db.payments.createIndex({ paymentDate: 1 }, { name: "idx_payments_paymentDate" });
db.payments.createIndex({ loanId: 1, dueDate: -1 }, { name: "idx_payments_loanId_dueDate" });
db.payments.createIndex(
  { userId: 1, paymentStatus: 1, dueDate: -1 },
  { name: "idx_payments_userId_status_due" }
);
db.payments.createIndex(
  { daysLate: 1, paymentStatus: 1 },
  { name: "idx_payments_delinquency" }
);

print("✔  Collection 'payments' ready.");
print("=== studentloan_db initialisation complete ===");
