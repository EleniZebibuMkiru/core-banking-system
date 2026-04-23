
# 🏦 Mini Core Banking System (MCBS)

**Lead Architect:** Eleni Zebibu  
**Team Size:** 4 Members  
**Location:** Addis Ababa, Ethiopia  
**Tech Stack:** Next.js (Frontend), Node.js/Express (Backend), MySQL (Database), TypeScript (Language)

---

## 📌 Project Vision
A secure, high-performance banking ecosystem built with a **Procedure-Driven Architecture**. The system ensures financial integrity by locking all business logic within the database layer using MySQL Stored Procedures and ACID-compliant transactions.

---

## 📂 System Modules & Logic

### 1. Client Registration (The KYC Engine)
Handles complex identity management using a **Supertype/Subtype** relationship.
- **Goal:** Capture "Know Your Customer" data for Individuals and Organizations.
- **Database Logic:** - `clients` table stores shared data (Phone, Email, Category).
    - `individual_details` & `non_individual_details` store specific KYC data.
- **Technical Implementation:** All registrations are handled via `sp_RegisterClient`.

### 2. Product Maintenance
Defines the "Banking Menu" available to customers.
- **Types:** Savings and Loans.
- **Logic:** Sets minimum balances, interest rates, and product expiry dates.

### 3. Account Maintenance
The bridge between a **Client** and a **Product**.
- **Unique Identifier:** Account Number = `BranchID + ProductID + ClientID`.
- **Validation:** Ensures a client cannot open duplicate accounts for the same product.

### 4. Transaction Module (The Ledger)
The engine for secure money movement.
- **Cash Transaction:** Single-account Debit/Credit.
- **Transfer Transaction:** Atomic transfer between two accounts.
- **Integrity:** Every transaction automatically triggers a balance update in the `Accounts` table.

### 5. Dashboard & Analytics
Real-time visibility into system health.
- **KPIs:** Weekly/Monthly client growth, Transaction volume trends, and Top 5 high-balance accounts.
- **UI:** Modern Bento Grid layout for high-density data visualization.

---

## 🛠 Database Strategy
To ensure maximum security and performance, this project follows a **Procedure-Only** rule:
1. **Zero Raw SQL:** The backend (Node.js) only executes `CALL` statements.
2. **Atomic Operations:** Uses `START TRANSACTION` and `COMMIT` to prevent data loss.
3. **Type Safety:** Integrated TypeScript interfaces to match database schemas.

---

## 🏗 System Architecture Flow
[Client Identification] ➡️ [Product Selection] ➡️ [Account Opening] ➡️ [Transaction Ledger] ➡️ [Dashboard Analytics]
