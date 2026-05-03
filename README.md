# SplitSmart 💚

A full-stack expense-splitting application that makes it easy to track shared expenses and settle debts among friends, roommates, or group members.

## 🎯 Features

- **User Authentication** - Secure login/registration with NextAuth.js and bcryptjs password hashing
- **Expense Groups** - Create groups and invite members to split expenses
- **Smart Expense Splitting** - Split expenses equally or with custom amounts
- **Balance Calculation** - Automatic calculation of who owes whom using a greedy debt simplification algorithm
- **Settlement Tracking** - Record payments to settle debts
- **Expense History** - View detailed history of expenses and settlements for each group
- **Responsive Design** - Beautiful, modern UI with animated backgrounds and smooth interactions

## 🏗️ Tech Stack

**Frontend:**
- Next.js 16+ (React 19)
- Tailwind CSS 4
- NextAuth.js (Authentication)
- JavaScript/React Hooks

**Backend:**
- Next.js API Routes
- NextAuth.js with Credentials Provider
- MySQL2/Promise

**Database:**
- MySQL (with connection pooling)

**Security:**
- bcryptjs (password hashing)
- JWT session management
- Server-only database access
- TLS/SSL database connections

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- MySQL 5.7+ or MySQL 8.0+

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Create a `.env.local` file in the root directory:
```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=splitsmart

# NextAuth
NEXTAUTH_SECRET=generate-a-random-secret-key
NEXTAUTH_URL=http://localhost:3000
```

Reference `.env.example` for all available configuration options.

3. **Create the database schema:**
```sql
CREATE DATABASE splitsmart;

USE splitsmart;

CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE groups (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_by_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by_id) REFERENCES users(id)
);

CREATE TABLE group_members (
  id VARCHAR(36) PRIMARY KEY,
  group_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NOT NULL,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (group_id) REFERENCES groups(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE KEY unique_member (group_id, user_id)
);

CREATE TABLE expenses (
  id VARCHAR(36) PRIMARY KEY,
  group_id VARCHAR(36) NOT NULL,
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  paid_by_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (group_id) REFERENCES groups(id),
  FOREIGN KEY (paid_by_id) REFERENCES users(id)
);

CREATE TABLE expense_splits (
  id VARCHAR(36) PRIMARY KEY,
  expense_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (expense_id) REFERENCES expenses(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE settlements (
  id VARCHAR(36) PRIMARY KEY,
  group_id VARCHAR(36) NOT NULL,
  payer_id VARCHAR(36) NOT NULL,
  receiver_id VARCHAR(36) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  settled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (group_id) REFERENCES groups(id),
  FOREIGN KEY (payer_id) REFERENCES users(id),
  FOREIGN KEY (receiver_id) REFERENCES users(id)
);
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Open in browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Registration & Login
1. Visit the app and click "Sign Up" or "Register"
2. Enter email and password
3. Login with your credentials

### Create a Group
1. Go to Dashboard
2. Click "New Group"
3. Enter group name and add members by email
4. Start adding expenses!

### Add an Expense
1. Select a group
2. Click "Add Expense"
3. Enter description, amount, who paid, and how to split
4. Expense is automatically recorded

### Settle Debts
1. View balances for each group
2. Click "Settle" to record a payment
3. Balance updates automatically

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/callback/credentials` - Login (handled by NextAuth)
- `GET /api/auth/session` - Get current session

### Groups
- `GET /api/groups` - List user's groups
- `POST /api/groups` - Create new group

### Expenses
- `GET /api/expenses?groupId=...` - Get expenses for a group
- `POST /api/expenses` - Add new expense

### Balances
- `GET /api/balances/:groupId` - Get member balances for a group

### History
- `GET /api/history/:groupId` - Get transaction history

### Settlements
- `POST /api/settle` - Record a settlement payment

## 📁 Project Structure

```
splitsmart/
├── app/
│   ├── api/              # API routes (backend)
│   │   ├── auth/         # Authentication endpoints
│   │   ├── expenses/     # Expense endpoints
│   │   ├── groups/       # Group endpoints
│   │   ├── balances/     # Balance calculation
│   │   ├── history/      # History endpoints
│   │   └── settle/       # Settlement endpoints
│   ├── dashboard/        # Dashboard pages
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   ├── about/            # About page
│   ├── layout.js         # Root layout
│   ├── page.js           # Home page (redirects)
│   └── globals.css       # Global styles
├── lib/
│   ├── db.js             # Database connection pool
│   └── balanceCalc.js    # Balance calculation algorithm
├── public/               # Static assets
├── package.json          # Dependencies
├── .env.example          # Environment variables template
└── README.md             # This file
```

## 🧮 Balance Calculation Algorithm

The app uses a **greedy debt simplification algorithm** to minimize the number of transactions needed to settle all debts. This avoids circular payments and reduces complexity.

**Example:**
- Alice paid $30 (owes from Bob, Charlie)
- Bob paid $0 (owes $15)
- Charlie paid $0 (owes $15)

The algorithm minimizes settlement paths by calculating net balances and matching creditors with debtors efficiently.

**Implementation:** See [lib/balanceCalc.js](lib/balanceCalc.js)

## 🔒 Security Considerations

✅ **Current Security Measures:**
- Passwords hashed with bcryptjs (10 salt rounds)
- JWT-based session management with NextAuth.js
- Server-side only database operations (`server-only` import)
- TLS 1.2+ required for database connections
- Protected API endpoints with session verification
- Credentials provider (no OAuth leaks)

⚠️ **Future Security Improvements:**
- Input validation on all API endpoints
- Rate limiting on authentication endpoints
- CSRF protection tokens
- Audit logging for financial transactions
- API request signing for integrity

## 🛠️ Development Commands

### Run in development mode
```bash
npm run dev
```

### Build for production
```bash
npm run build
npm start
```

### Lint code
```bash
npm run lint
```

## 📝 Environment Variables

Create `.env.local` with the following variables:

```env
# Database Configuration
DB_HOST=localhost                    # MySQL host
DB_PORT=3306                         # MySQL port
DB_USER=root                         # MySQL username
DB_PASSWORD=your_password_here       # MySQL password
DB_NAME=splitsmart                   # Database name

# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key      # Generate with: openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000   # App URL (change for production)
```

See `.env.example` for the template.

## 🐛 Known Limitations

- **No pagination** on expense lists (impacts performance with many expenses)
- **Floating-point arithmetic** for amounts (should use integer cents in production)
- **No cascading delete** on group removal
- **Limited input validation** on API endpoints
- **No rate limiting** on authentication endpoints
- **No CSRF protection** currently implemented

## 📊 Database Schema

The project uses a normalized MySQL schema with the following tables:

| Table | Purpose |
|-------|---------|
| `users` | User accounts and authentication |
| `groups` | Expense groups/trips |
| `group_members` | Group membership tracking |
| `expenses` | Expense records |
| `expense_splits` | How expenses are split among members |
| `settlements` | Payment records to settle debts |

## 🚀 Deployment

The app is production-ready with:
- Environment variable configuration
- Connection pooling for database efficiency
- Secure password hashing
- JWT session management

Deployment platforms: Vercel, Netlify, AWS, Azure, or any Node.js host.

## 📚 Learning Resources

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hooks Guide](https://react.dev/reference/react)

## 👨‍💼 Author

Created as a final project for **CSC350 - Full Stack Development**

## 📄 License

This project is provided as-is for educational purposes.

---
