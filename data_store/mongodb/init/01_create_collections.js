// =============================================================================
// Student Loan MongoDB Initialisation Script
// Runs automatically on first container start via docker-entrypoint-initdb.d
// Target database: studentloan_db
// Collections: users | loans | payments
// =============================================================================

db = db.getSiblingDB("studentloan_db");

// ---------------------------------------------------------------------------
// Create application user (least-privilege)
// ---------------------------------------------------------------------------
db.createUser({
  user: "app_user",
  pwd: "app_secret",
  roles: [{ role: "readWrite", db: "studentloan_db" }],
});

// ===========================================================================
// 1. USERS COLLECTION
// Represents student borrowers (and optionally co-signers / guardians).
// ===========================================================================
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "User",
      required: [
        "userId",
        "firstName",
        "lastName",
        "dateOfBirth",
        "email",
        "ssn",
        "address",
        "enrollmentInfo",
        "createdAt",
        "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },

        // ── Identity ─────────────────────────────────────────────────────────
        userId: {
          bsonType: "string",
          description: "UUID surrogate key – required, unique",
        },
        firstName: { bsonType: "string", maxLength: 100 },
        middleName: { bsonType: "string", maxLength: 100 },
        lastName: { bsonType: "string", maxLength: 100 },
        suffix: {
          bsonType: "string",
          enum: ["Jr.", "Sr.", "II", "III", "IV", ""],
        },
        dateOfBirth: {
          bsonType: "date",
          description: "ISO date – borrower must be >= 16",
        },
        ssn: {
          bsonType: "string",
          description: "Encrypted / masked Social Security Number (last 4 stored in plain)",
          pattern: "^[0-9]{3}-[0-9]{2}-[0-9]{4}$",
        },
        citizenshipStatus: {
          bsonType: "string",
          enum: ["US_CITIZEN", "PERMANENT_RESIDENT", "ELIGIBLE_NON_CITIZEN", "OTHER"],
        },

        // ── Contact ──────────────────────────────────────────────────────────
        email: {
          bsonType: "string",
          pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$",
        },
        phone: {
          bsonType: "object",
          required: ["primary"],
          properties: {
            primary: { bsonType: "string", pattern: "^\\+?[0-9]{10,15}$" },
            secondary: { bsonType: "string", pattern: "^\\+?[0-9]{10,15}$" },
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
            country: { bsonType: "string", maxLength: 2, description: "ISO-3166 alpha-2" },
          },
        },

        // ── Enrollment ───────────────────────────────────────────────────────
        enrollmentInfo: {
          bsonType: "object",
          required: ["schoolName", "schoolOpeId", "enrollmentStatus"],
          properties: {
            schoolName: { bsonType: "string" },
            schoolOpeId: {
              bsonType: "string",
              description: "Office of Postsegondary Education (OPE) school identifier",
            },
            campusCode: { bsonType: "string" },
            programOfStudy: { bsonType: "string" },
            degreeLevel: {
              bsonType: "string",
              enum: [
                "UNDERGRADUATE",
                "GRADUATE",
                "DOCTORAL",
                "CERTIFICATE",
                "PROFESSIONAL",
                "OTHER",
              ],
            },
            enrollmentStatus: {
              bsonType: "string",
              enum: [
                "FULL_TIME",
                "HALF_TIME",
                "LESS_THAN_HALF_TIME",
                "GRADUATED",
                "WITHDRAWN",
                "NOT_ENROLLED",
              ],
            },
            enrollmentStartDate: { bsonType: "date" },
            expectedGraduationDate: { bsonType: "date" },
            actualGraduationDate: { bsonType: "date" },
          },
        },

        // ── Financial Profile ─────────────────────────────────────────────────
        financialProfile: {
          bsonType: "object",
          properties: {
            creditScore: { bsonType: "int", minimum: 300, maximum: 850 },
            creditScoreDate: { bsonType: "date" },
            creditBureau: {
              bsonType: "string",
              enum: ["EQUIFAX", "EXPERIAN", "TRANSUNION"],
            },
            annualIncome: { bsonType: "double", minimum: 0 },
            employmentStatus: {
              bsonType: "string",
              enum: [
                "EMPLOYED_FULL_TIME",
                "EMPLOYED_PART_TIME",
                "SELF_EMPLOYED",
                "UNEMPLOYED",
                "STUDENT",
                "RETIRED",
              ],
            },
            employer: { bsonType: "string" },
            dependents: { bsonType: "int", minimum: 0 },
            familySize: { bsonType: "int", minimum: 1 },
          },
        },

        // ── FAFSA / Federal Aid ───────────────────────────────────────────────
        federalAid: {
          bsonType: "object",
          properties: {
            fafsaCompletionYear: { bsonType: "string" },
            studentAidIndex: { bsonType: "double" },
            pellGrantEligible: { bsonType: "bool" },
            dependencyStatus: {
              bsonType: "string",
              enum: ["DEPENDENT", "INDEPENDENT"],
            },
          },
        },

        // ── Account Control ──────────────────────────────────────────────────
        accountStatus: {
          bsonType: "string",
          enum: ["ACTIVE", "SUSPENDED", "CLOSED", "DECEASED"],
          description: "Overall account standing",
        },
        marketingOptIn: { bsonType: "bool" },
        electronicConsent: { bsonType: "bool" },

        // ── Audit ────────────────────────────────────────────────────────────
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

// Indexes – users
db.users.createIndex({ userId: 1 }, { unique: true, name: "uidx_users_userId" });
db.users.createIndex({ email: 1 }, { unique: true, name: "uidx_users_email" });
db.users.createIndex({ ssn: 1 }, { unique: true, name: "uidx_users_ssn" });
db.users.createIndex(
  { "enrollmentInfo.schoolOpeId": 1, "enrollmentInfo.enrollmentStatus": 1 },
  { name: "idx_users_school_enrollment" }
);
db.users.createIndex({ accountStatus: 1 }, { name: "idx_users_accountStatus" });
db.users.createIndex(
  { lastName: 1, firstName: 1 },
  { name: "idx_users_name" }
);

print("✔  Collection 'users' created with schema validator and indexes.");

// ===========================================================================
// 2. LOANS COLLECTION
// Represents individual student loan accounts (one doc per loan disbursement).
// ===========================================================================
db.createCollection("loans", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Loan",
      required: [
        "loanId",
        "userId",
        "loanType",
        "loanStatus",
        "principalAmount",
        "interestRate",
        "loanTermMonths",
        "disbursementDate",
        "firstPaymentDueDate",
        "maturityDate",
        "schoolInfo",
        "repaymentPlan",
        "createdAt",
        "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },

        // ── Identifiers ──────────────────────────────────────────────────────
        loanId: { bsonType: "string", description: "UUID surrogate key" },
        userId: { bsonType: "string", description: "FK → users.userId" },
        cosignerId: {
          bsonType: "string",
          description: "FK → users.userId for co-signer (private loans)",
        },
        externalLoanId: {
          bsonType: "string",
          description: "Servicer or originator reference number",
        },

        // ── Loan Classification ──────────────────────────────────────────────
        loanType: {
          bsonType: "string",
          enum: [
            "DIRECT_SUBSIDIZED",
            "DIRECT_UNSUBSIDIZED",
            "DIRECT_PLUS_PARENT",
            "DIRECT_PLUS_GRAD",
            "DIRECT_CONSOLIDATION",
            "PRIVATE",
            "REFINANCED",
          ],
        },
        loanStatus: {
          bsonType: "string",
          enum: [
            "PENDING_APPROVAL",
            "APPROVED",
            "DISBURSED",
            "IN_SCHOOL",
            "GRACE_PERIOD",
            "IN_REPAYMENT",
            "DEFERRED",
            "FORBEARANCE",
            "PAID_OFF",
            "DEFAULTED",
            "CHARGED_OFF",
            "CANCELLED",
          ],
        },
        loanPurpose: {
          bsonType: "string",
          enum: ["TUITION", "HOUSING", "BOOKS_SUPPLIES", "LIVING_EXPENSES", "OTHER"],
        },

        // ── Financial Terms ──────────────────────────────────────────────────
        principalAmount: {
          bsonType: "double",
          minimum: 0,
          description: "Original disbursed principal in USD",
        },
        currentBalance: {
          bsonType: "double",
          minimum: 0,
          description: "Remaining principal balance",
        },
        accruedInterest: {
          bsonType: "double",
          minimum: 0,
          description: "Interest accrued but not yet capitalised",
        },
        capitalisedInterest: {
          bsonType: "double",
          minimum: 0,
          description: "Interest that has been added to principal",
        },
        interestRate: {
          bsonType: "double",
          minimum: 0,
          maximum: 100,
          description: "Annual percentage rate (APR)",
        },
        interestRateType: {
          bsonType: "string",
          enum: ["FIXED", "VARIABLE"],
        },
        originationFee: {
          bsonType: "double",
          minimum: 0,
          description: "Upfront fee deducted from disbursement (federal loans only)",
        },
        originationFeeRate: {
          bsonType: "double",
          minimum: 0,
          description: "Origination fee as a percentage",
        },
        loanTermMonths: {
          bsonType: "int",
          minimum: 1,
          description: "Total repayment term in months",
        },
        monthlyPaymentAmount: {
          bsonType: "double",
          minimum: 0,
          description: "Scheduled monthly payment (may vary with IDR plans)",
        },

        // ── Key Dates ────────────────────────────────────────────────────────
        applicationDate: { bsonType: "date" },
        approvalDate: { bsonType: "date" },
        disbursementDate: { bsonType: "date" },
        academicPeriodStart: { bsonType: "date" },
        academicPeriodEnd: { bsonType: "date" },
        gracePeriodEndDate: {
          bsonType: "date",
          description: "Typically 6 months after graduation / leaving school",
        },
        firstPaymentDueDate: { bsonType: "date" },
        maturityDate: { bsonType: "date" },
        lastPaymentDate: { bsonType: "date" },
        paidOffDate: { bsonType: "date" },

        // ── School Info ──────────────────────────────────────────────────────
        schoolInfo: {
          bsonType: "object",
          required: ["schoolName", "schoolOpeId", "academicYear"],
          properties: {
            schoolName: { bsonType: "string" },
            schoolOpeId: { bsonType: "string" },
            programOfStudy: { bsonType: "string" },
            academicYear: {
              bsonType: "string",
              pattern: "^[0-9]{4}-[0-9]{4}$",
              description: "e.g. 2025-2026",
            },
            semester: {
              bsonType: "string",
              enum: ["FALL", "SPRING", "SUMMER", "ANNUAL"],
            },
          },
        },

        // ── Repayment ────────────────────────────────────────────────────────
        repaymentPlan: {
          bsonType: "string",
          enum: [
            "STANDARD_10_YEAR",
            "GRADUATED",
            "EXTENDED_FIXED",
            "EXTENDED_GRADUATED",
            "INCOME_BASED_IBR",
            "PAY_AS_YOU_EARN_PAYE",
            "REVISED_PAY_AS_YOU_EARN_REPAYE",
            "INCOME_CONTINGENT_ICR",
            "SAVING_ON_VALUABLE_EDUCATION_SAVE",
          ],
        },
        repaymentStartDate: { bsonType: "date" },
        autoPayEnrolled: {
          bsonType: "bool",
          description: "0.25% rate reduction for ACH auto-pay",
        },
        autoPayDiscountRate: { bsonType: "double" },

        // ── Deferment / Forbearance ──────────────────────────────────────────
        deferment: {
          bsonType: "object",
          properties: {
            isActive: { bsonType: "bool" },
            type: {
              bsonType: "string",
              enum: [
                "IN_SCHOOL",
                "GRADUATE_FELLOWSHIP",
                "REHABILITATION",
                "MILITARY",
                "UNEMPLOYMENT",
                "ECONOMIC_HARDSHIP",
                "OTHER",
              ],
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
              enum: [
                "MANDATORY",
                "GENERAL",
                "DISASTER",
                "ADMINISTRATIVE",
                "COVID",
              ],
            },
            startDate: { bsonType: "date" },
            endDate: { bsonType: "date" },
            approvedBy: { bsonType: "string" },
          },
        },

        // ── Forgiveness / Discharge ──────────────────────────────────────────
        forgivenessProgram: {
          bsonType: "string",
          enum: [
            "PUBLIC_SERVICE_LOAN_FORGIVENESS",
            "TEACHER_LOAN_FORGIVENESS",
            "TOTAL_PERMANENT_DISABILITY",
            "BORROWER_DEFENSE",
            "CLOSED_SCHOOL",
            "DEATH_DISCHARGE",
            "NONE",
          ],
        },
        forgivenessProgramEnrollDate: { bsonType: "date" },
        qualifyingPaymentsCount: {
          bsonType: "int",
          minimum: 0,
          description: "Number of qualifying PSLF / TLF payments made",
        },

        // ── Servicer Information ─────────────────────────────────────────────
        servicerName: { bsonType: "string" },
        servicerAccountNumber: { bsonType: "string" },

        // ── Delinquency & Default ────────────────────────────────────────────
        daysDelinquent: { bsonType: "int", minimum: 0 },
        defaultDate: { bsonType: "date" },
        totalLateFeesPaid: { bsonType: "double", minimum: 0 },

        // ── Audit ────────────────────────────────────────────────────────────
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

// Indexes – loans
db.loans.createIndex({ loanId: 1 }, { unique: true, name: "uidx_loans_loanId" });
db.loans.createIndex({ userId: 1 }, { name: "idx_loans_userId" });
db.loans.createIndex({ cosignerId: 1 }, { name: "idx_loans_cosignerId", sparse: true });
db.loans.createIndex({ loanStatus: 1 }, { name: "idx_loans_loanStatus" });
db.loans.createIndex({ loanType: 1 }, { name: "idx_loans_loanType" });
db.loans.createIndex(
  { userId: 1, loanStatus: 1 },
  { name: "idx_loans_userId_status" }
);
db.loans.createIndex(
  { "schoolInfo.schoolOpeId": 1, "schoolInfo.academicYear": 1 },
  { name: "idx_loans_school_year" }
);
db.loans.createIndex({ maturityDate: 1 }, { name: "idx_loans_maturityDate" });
db.loans.createIndex({ daysDelinquent: 1 }, { name: "idx_loans_daysDelinquent" });

print("✔  Collection 'loans' created with schema validator and indexes.");

// ===========================================================================
// 3. PAYMENTS COLLECTION
// Represents individual payment transactions applied to a loan.
// ===========================================================================
db.createCollection("payments", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Payment",
      required: [
        "paymentId",
        "loanId",
        "userId",
        "dueDate",
        "paymentStatus",
        "paymentAmount",
        "createdAt",
        "updatedAt",
      ],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },

        // ── Identifiers ──────────────────────────────────────────────────────
        paymentId: { bsonType: "string", description: "UUID surrogate key" },
        loanId: { bsonType: "string", description: "FK → loans.loanId" },
        userId: { bsonType: "string", description: "FK → users.userId" },
        transactionId: {
          bsonType: "string",
          description: "External payment processor / ACH trace number",
        },
        batchId: {
          bsonType: "string",
          description: "Batch processing group identifier",
        },
        reversalOfPaymentId: {
          bsonType: "string",
          description: "FK → payments.paymentId if this record reverses a prior payment",
        },

        // ── Amounts ──────────────────────────────────────────────────────────
        paymentAmount: {
          bsonType: "double",
          minimum: 0,
          description: "Total payment amount received in USD",
        },
        principalPaid: { bsonType: "double", minimum: 0 },
        interestPaid: { bsonType: "double", minimum: 0 },
        feesPaid: { bsonType: "double", minimum: 0 },
        lateFeeWaived: { bsonType: "double", minimum: 0 },
        overpaymentAmount: {
          bsonType: "double",
          minimum: 0,
          description: "Amount applied to next month's payment or refunded",
        },
        scheduledPaymentAmount: {
          bsonType: "double",
          minimum: 0,
          description: "Payment amount per the repayment schedule",
        },

        // ── Dates ────────────────────────────────────────────────────────────
        dueDate: { bsonType: "date", description: "Scheduled due date" },
        paymentDate: { bsonType: "date", description: "Actual date payment received" },
        effectiveDate: {
          bsonType: "date",
          description: "Date applied to loan balance (may differ from receipt date)",
        },
        postedDate: { bsonType: "date", description: "Date posted in the system" },
        reversalDate: { bsonType: "date" },

        // ── Status ───────────────────────────────────────────────────────────
        paymentStatus: {
          bsonType: "string",
          enum: [
            "SCHEDULED",
            "PENDING",
            "PROCESSING",
            "COMPLETED",
            "FAILED",
            "RETURNED",
            "REVERSED",
            "CANCELLED",
            "REFUNDED",
          ],
        },
        failureReason: {
          bsonType: "string",
          enum: [
            "INSUFFICIENT_FUNDS",
            "INVALID_ACCOUNT",
            "ACCOUNT_CLOSED",
            "PAYMENT_STOPPED",
            "UNAUTHORISED",
            "TECHNICAL_ERROR",
            "OTHER",
          ],
        },
        returnCode: {
          bsonType: "string",
          description: "ACH return code (e.g. R01, R02) if applicable",
        },

        // ── Payment Method ────────────────────────────────────────────────────
        paymentMethod: {
          bsonType: "string",
          enum: [
            "ACH_AUTO_PAY",
            "ACH_MANUAL",
            "CREDIT_CARD",
            "DEBIT_CARD",
            "CHECK",
            "MONEY_ORDER",
            "WIRE_TRANSFER",
            "ONLINE_PORTAL",
            "MOBILE_APP",
            "IVR_PHONE",
            "MAIL",
            "EMPLOYER_PAYROLL",
          ],
        },
        paymentSource: {
          bsonType: "string",
          enum: ["AUTO_PAY", "MANUAL", "EMPLOYER", "THIRD_PARTY", "SYSTEM"],
        },

        // ── Bank / ACH Details ────────────────────────────────────────────────
        bankAccount: {
          bsonType: "object",
          properties: {
            bankName: { bsonType: "string" },
            accountType: {
              bsonType: "string",
              enum: ["CHECKING", "SAVINGS"],
            },
            last4: {
              bsonType: "string",
              pattern: "^[0-9]{4}$",
              description: "Last 4 digits of bank account number",
            },
            routingLast4: {
              bsonType: "string",
              pattern: "^[0-9]{4}$",
            },
          },
        },

        // ── Loan Balance Snapshot (post-payment) ─────────────────────────────
        remainingPrincipalBalance: {
          bsonType: "double",
          minimum: 0,
          description: "Outstanding principal balance after this payment",
        },
        remainingAccruedInterest: {
          bsonType: "double",
          minimum: 0,
          description: "Accrued interest remaining after this payment",
        },

        // ── Delinquency ───────────────────────────────────────────────────────
        daysLate: {
          bsonType: "int",
          minimum: 0,
          description: "Number of days payment was received past due date",
        },
        lateFeeCharged: { bsonType: "double", minimum: 0 },

        // ── Communication ─────────────────────────────────────────────────────
        confirmationNumber: {
          bsonType: "string",
          description: "Borrower-facing confirmation reference",
        },
        notificationSent: { bsonType: "bool" },
        notificationChannel: {
          bsonType: "string",
          enum: ["EMAIL", "SMS", "PUSH", "NONE"],
        },

        // ── Notes ─────────────────────────────────────────────────────────────
        notes: {
          bsonType: "string",
          maxLength: 500,
          description: "Agent or system notes about this payment event",
        },

        // ── Audit ────────────────────────────────────────────────────────────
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

// Indexes – payments
db.payments.createIndex({ paymentId: 1 }, { unique: true, name: "uidx_payments_paymentId" });
db.payments.createIndex({ loanId: 1 }, { name: "idx_payments_loanId" });
db.payments.createIndex({ userId: 1 }, { name: "idx_payments_userId" });
db.payments.createIndex({ transactionId: 1 }, { sparse: true, name: "idx_payments_transactionId" });
db.payments.createIndex({ paymentStatus: 1 }, { name: "idx_payments_status" });
db.payments.createIndex({ dueDate: 1 }, { name: "idx_payments_dueDate" });
db.payments.createIndex({ paymentDate: 1 }, { name: "idx_payments_paymentDate" });
db.payments.createIndex(
  { loanId: 1, dueDate: -1 },
  { name: "idx_payments_loanId_dueDate" }
);
db.payments.createIndex(
  { userId: 1, paymentStatus: 1, dueDate: -1 },
  { name: "idx_payments_userId_status_due" }
);
db.payments.createIndex(
  { daysLate: 1, paymentStatus: 1 },
  { name: "idx_payments_delinquency" }
);

print("✔  Collection 'payments' created with schema validator and indexes.");

print("=== studentloan_db initialisation complete ===");
