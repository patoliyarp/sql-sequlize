# 📚 Library Management System — Sequelize + PostgreSQL

A complete Library Management REST API built with **Node.js**, **Express**, **TypeScript**, **Sequelize ORM** and **PostgreSQL**.

> This README is also a **learning guide** — it teaches you Sequelize from scratch with real examples from this project.

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Setup & Run](#-setup--run)
3. [API Endpoints](#-api-endpoints)
4. [Database Schema Visualization](#-database-schema-visualization)
5. [What is Sequelize?](#-what-is-sequelize)
6. [Sequelize Setup — Step by Step](#-sequelize-setup--step-by-step)
7. [Models — Defining Tables](#-models--defining-tables)
8. [Database Relationships (Theory)](#-database-relationships-theory)
   - [One-to-One](#1️⃣-one-to-one)
   - [One-to-Many](#2️⃣-one-to-many)
   - [Many-to-Many](#3️⃣-many-to-many)
9. [Sequelize Associations (Code)](#-sequelize-associations-code)
   - [hasOne](#-hasone)
   - [hasMany](#-hasmany)
   - [belongsTo](#-belongsto)
   - [belongsToMany](#-belongstomany)
10. [Associations in This Project](#-associations-in-this-project)
11. [Sync vs Migration](#-sync-vs-migration)
12. [Sequelize Sync (sync)](#-sequelize-sync)
13. [Sequelize Migrations](#-sequelize-migrations)
14. [CRUD Queries](#-crud-queries)
15. [Finder Methods](#-finder-methods)
16. [SQL Joins — Theory](#-sql-joins--theory)
17. [Joins in Sequelize (include)](#-joins-in-sequelize-include)
18. [Cascade Delete](#-cascade-delete)
19. [Raw Queries](#-raw-queries)
20. [Common Errors & Fixes](#-common-errors--fixes)
21. [Cheat Sheet](#-cheat-sheet)

---

## 🏗 Project Overview

### Features
- **Users**: Create, Read, Update, Delete users
- **Books**: Create, Read, Update, Delete books
- **Borrow System**: Borrow and return books
- **Queries**: Books borrowed by a user · Users with 2+ borrowed books
- **Cascade Delete**: Deleting a user removes all their borrow records
- **Associations**: Full Many-to-Many relationship via junction table

### Tech Stack
| Technology  | Purpose            |
|-------------|--------------------|
| Node.js     | Runtime            |
| Express 5   | HTTP Framework     |
| TypeScript  | Type Safety        |
| Sequelize 7 | ORM (v7 alpha)     |
| PostgreSQL  | Relational Database|

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure `.env`
```env
PORT=3000
DB_NAME=students
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
```

### 3. Make sure PostgreSQL is running and the database exists
```sql
CREATE DATABASE students;
```

### 4. Run the dev server
```bash
npm run dev
```

The server starts at `http://localhost:3000`. Sequelize will auto-create/alter tables on startup.

---

## 📡 API Endpoints

### Users
| Method   | Endpoint             | Description       |
|----------|----------------------|-------------------|
| `POST`   | `/api/v1/users`      | Create a user     |
| `GET`    | `/api/v1/users`      | Get all users     |
| `GET`    | `/api/v1/users/:id`  | Get user by ID    |
| `PUT`    | `/api/v1/users/:id`  | Update a user     |
| `DELETE` | `/api/v1/users/:id`  | Delete a user (cascade) |

### Books
| Method   | Endpoint             | Description       |
|----------|----------------------|-------------------|
| `POST`   | `/api/v1/books`      | Add a book        |
| `GET`    | `/api/v1/books`      | Get all books     |
| `GET`    | `/api/v1/books/:id`  | Get book by ID    |
| `PUT`    | `/api/v1/books/:id`  | Update a book     |
| `DELETE` | `/api/v1/books/:id`  | Delete a book     |

### Borrow / Return
| Method   | Endpoint                              | Description                        |
|----------|---------------------------------------|------------------------------------|
| `POST`   | `/api/v1/borrow`                      | Borrow a book `{userId, bookId}`   |
| `DELETE` | `/api/v1/borrow`                      | Return a book `{userId, bookId}`   |
| `GET`    | `/api/v1/borrow/user/:userId`         | Books borrowed by a user           |
| `GET`    | `/api/v1/borrow/users/more-than-two`  | Users with more than 2 books       |

---

## 🗃 Database Schema Visualization

### Tables

```
┌─────────────────────────────┐
│          users              │
├─────────────────────────────┤
│ id        INTEGER (PK, AI)  │
│ name      VARCHAR           │
│ email     VARCHAR (UNIQUE)  │
│ createdAt TIMESTAMP         │
│ updatedAt TIMESTAMP         │
└──────────────┬──────────────┘
               │
               │ 1 User has Many BorrowedBooks
               │
┌──────────────▼──────────────┐
│       borrowed_books        │
├─────────────────────────────┤
│ id        INTEGER (PK, AI)  │
│ userId    INTEGER (FK)  ────┼──► users.id     (CASCADE DELETE)
│ bookId    INTEGER (FK)  ────┼──► books.id     (CASCADE DELETE)
│ createdAt TIMESTAMP         │
│ updatedAt TIMESTAMP         │
└──────────────▲──────────────┘
               │
               │ 1 Book has Many BorrowedBooks
               │
┌──────────────┴──────────────┐
│          books              │
├─────────────────────────────┤
│ id        INTEGER (PK, AI)  │
│ title     VARCHAR           │
│ author    VARCHAR           │
│ category  VARCHAR           │
│ createdAt TIMESTAMP         │
│ updatedAt TIMESTAMP         │
└─────────────────────────────┘
```

### Relationship Flow

```
  ┌──────┐         ┌───────────────┐         ┌──────┐
  │ User │ ──1:M──►│ BorrowedBook  │◄──M:1── │ Book │
  │      │◄──M:M──►│ (junction)    │◄──M:M──►│      │
  └──────┘         └───────────────┘         └──────┘

  User ──hasMany──► BorrowedBook ◄──hasMany── Book
  User ◄──belongsToMany──► Book  (through BorrowedBook)
```

### Students Table (separate)

```
┌─────────────────────────────┐
│         students            │
├─────────────────────────────┤
│ id        INTEGER (PK, AI)  │
│ name      VARCHAR           │
│ email     VARCHAR (UNIQUE)  │
│ age       INTEGER           │
│ course    VARCHAR           │
└─────────────────────────────┘
```

---

## 🤔 What is Sequelize?

**Sequelize** is an **ORM (Object-Relational Mapper)** for Node.js. It lets you interact with SQL databases (PostgreSQL, MySQL, SQLite, MSSQL) using **JavaScript/TypeScript objects** instead of writing raw SQL queries.

### Without Sequelize (Raw SQL)
```sql
INSERT INTO users (name, email) VALUES ('Ravi', 'ravi@gmail.com');
SELECT * FROM users WHERE id = 1;
```

### With Sequelize (JavaScript)
```typescript
// Create
const user = await User.create({ name: "Ravi", email: "ravi@gmail.com" });

// Read
const user = await User.findByPk(1);
```

### Why Use Sequelize?
| Feature            | Benefit                                          |
|--------------------|--------------------------------------------------|
| No raw SQL         | Write JS/TS objects instead of SQL strings        |
| Type safety        | TypeScript support catches errors at compile time |
| Associations       | Define relationships between tables easily        |
| Migrations         | Version control for your database schema          |
| Validation         | Built-in data validation (isEmail, isURL, etc.)   |
| Database agnostic  | Switch between PostgreSQL, MySQL, SQLite easily   |

---

## 🔧 Sequelize Setup — Step by Step

### Step 1: Install packages

```bash
# Sequelize v7 (alpha) with PostgreSQL
npm install @sequelize/core @sequelize/postgres pg

# OR Sequelize v6 (stable)
npm install sequelize pg pg-hstore
```

### Step 2: Create the Sequelize instance

```typescript
// src/config/db.config.ts
import { Sequelize } from "@sequelize/core";
import { PostgresDialect } from "@sequelize/postgres";

export const sequelize = new Sequelize({
  dialect: PostgresDialect,    // Which database?
  database: "students",        // Database name
  user: "postgres",            // DB username
  password: "password",        // DB password
  host: "localhost",           // DB host
  port: 5432,                  // DB port
  ssl: false,                  // SSL connection?
});
```

### Step 3: Test the connection

```typescript
async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected!");
  } catch (error) {
    console.error("❌ Connection failed:", error);
  }
}
```

### Step 4: Sync models (create tables)

```typescript
await sequelize.sync();         // Create tables if they don't exist
await sequelize.sync({ alter: true });  // Alter tables to match models
await sequelize.sync({ force: true });  // DROP + recreate tables (⚠️ data loss!)
```

---

## 📊 Models — Defining Tables

A **Model** in Sequelize represents a **table** in your database. Each model instance represents a **row** in that table.

### How to define a model

```typescript
import { Model, DataTypes } from "@sequelize/core";
import { sequelize } from "../config/db.config";

// The class = the table
export class User extends Model {
  declare id: number;      // TypeScript type declarations
  declare name: string;
  declare email: string;
}

// Define columns and their types
User.init(
  {
    id: {
      type: DataTypes.INTEGER,    // Column type
      autoIncrement: true,        // Auto-generate IDs
      primaryKey: true,           // This is the primary key
    },
    name: {
      type: DataTypes.STRING,     // VARCHAR(255)
      allowNull: false,           // Cannot be NULL (required)
    },
    email: {
      type: DataTypes.STRING,
      unique: true,               // No duplicate emails
      allowNull: false,
      validate: {
        isEmail: true,            // Built-in email validation
      },
    },
  },
  {
    sequelize,                    // Pass the connection instance
    tableName: "users",           // Explicit table name
    timestamps: true,             // Adds createdAt & updatedAt
  },
);
```

### Common DataTypes

| Sequelize Type           | SQL Type       | Use Case              |
|--------------------------|---------------|-----------------------|
| `DataTypes.STRING`       | VARCHAR(255)  | Short text            |
| `DataTypes.STRING(1234)` | VARCHAR(1234) | Custom length text    |
| `DataTypes.TEXT`         | TEXT          | Long text             |
| `DataTypes.INTEGER`      | INTEGER       | Whole numbers         |
| `DataTypes.FLOAT`        | FLOAT         | Decimal numbers       |
| `DataTypes.BOOLEAN`      | BOOLEAN       | true/false            |
| `DataTypes.DATE`         | TIMESTAMP     | Date and time         |
| `DataTypes.DATEONLY`     | DATE          | Date without time     |
| `DataTypes.JSON`         | JSON          | JSON objects          |
| `DataTypes.ENUM(...)`    | ENUM          | Fixed set of values   |
| `DataTypes.UUID`         | UUID          | Universally unique ID |

### Column Options

```typescript
{
  type: DataTypes.STRING,
  allowNull: false,          // NOT NULL constraint
  unique: true,              // UNIQUE constraint
  defaultValue: "unknown",   // Default value
  primaryKey: true,          // PRIMARY KEY
  autoIncrement: true,       // Auto-increment
  references: {              // Foreign key
    model: OtherModel,
    key: "id",
  },
  onDelete: "CASCADE",       // What happens when referenced row is deleted
  onUpdate: "CASCADE",       // What happens when referenced row is updated
  validate: {                // Built-in validators
    isEmail: true,
    isURL: true,
    len: [2, 50],           // Length between 2-50
    min: 0,
    max: 100,
    isIn: [["A", "B", "C"]],
  },
}
```

---

## 🔗 Database Relationships (Theory)

In relational databases, tables are **connected** to each other through relationships. There are 3 types:

### 1️⃣ One-to-One

**One record** in Table A relates to **exactly one record** in Table B.

```
┌──────────────┐          ┌──────────────┐
│    User      │          │   Profile    │
├──────────────┤          ├──────────────┤
│ id (PK)      │──── 1:1 ─│ id (PK)      │
│ name         │          │ userId (FK)  │◄── points to User.id
│ email        │          │ bio          │
│              │          │ avatar       │
└──────────────┘          └──────────────┘

Example: Each user has exactly ONE profile.
         Each profile belongs to exactly ONE user.
```

**Real-world examples:**
- User ↔ Profile
- Country ↔ Capital
- Employee ↔ Passport

---

### 2️⃣ One-to-Many

**One record** in Table A relates to **many records** in Table B.

```
┌──────────────┐          ┌──────────────┐
│    User      │          │    Post      │
├──────────────┤          ├──────────────┤
│ id (PK)      │──── 1:M ─│ id (PK)      │
│ name         │          │ userId (FK)  │◄── points to User.id
│ email        │          │ title        │
│              │          │ content      │
└──────────────┘          └──────────────┘

Example: One user can have MANY posts.
         Each post belongs to only ONE user.
```

**Real-world examples:**
- User → Posts (one user writes many posts)
- Category → Products (one category has many products)
- Author → Books (one author writes many books)

---

### 3️⃣ Many-to-Many

**Many records** in Table A relate to **many records** in Table B. This requires a **junction table** (also called a join/bridge/pivot table).

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│    User      │     │  borrowed_books  │     │    Book      │
├──────────────┤     │  (junction table)│     ├──────────────┤
│ id (PK)      │◄────│ userId (FK)      │     │ id (PK)      │
│ name         │     │ bookId (FK)      │────►│ title        │
│ email        │     │ borrowDate       │     │ author       │
└──────────────┘     └──────────────────┘     └──────────────┘

Example: One user can borrow MANY books.
         One book can be borrowed by MANY users.
```

**Real-world examples:**
- Students ↔ Courses (one student takes many courses, one course has many students)
- Users ↔ Roles (one user can have many roles, one role can have many users)
- **Users ↔ Books** (this project! one user borrows many books, one book is borrowed by many users)

---

## 🧩 Sequelize Associations (Code)

Sequelize provides **4 association methods** to define relationships:

### 🔹 hasOne

**"Table A has one Table B"** — puts the foreign key in Table B.

```typescript
// A User has one Profile
User.hasOne(Profile, {
  foreignKey: "userId",    // Column name in Profile table
  as: "profile",           // Alias for eager loading
  onDelete: "CASCADE",     // Delete profile when user is deleted
});

// Usage:
const user = await User.findByPk(1, {
  include: [{ model: Profile, as: "profile" }],
});
// user.profile → { id: 1, userId: 1, bio: "Hello", avatar: "pic.jpg" }
```

**SQL this generates:**
```sql
-- Profile table gets a "userId" column:
ALTER TABLE profiles ADD COLUMN "userId" INTEGER REFERENCES users(id);
```

---

### 🔹 hasMany

**"Table A has many Table B"** — puts the foreign key in Table B (same as hasOne, but multiple rows).

```typescript
// A User has many Posts
User.hasMany(Post, {
  foreignKey: "userId",
  as: "posts",
  onDelete: "CASCADE",
});

// Usage:
const user = await User.findByPk(1, {
  include: [{ model: Post, as: "posts" }],
});
// user.posts → [{ id: 1, title: "..." }, { id: 2, title: "..." }]
```

**In this project:**
```typescript
// A User can have many BorrowedBook records
User.hasMany(BorrowedBook, {
  foreignKey: "userId",
  as: "borrowedRecords",
  onDelete: "CASCADE",
});
```

---

### 🔹 belongsTo

**"Table B belongs to Table A"** — the **inverse** of hasOne/hasMany. The foreign key is in the **current** model.

```typescript
// A Post belongs to a User
Post.belongsTo(User, {
  foreignKey: "userId",    // FK is in Post table
  as: "author",
});

// Usage:
const post = await Post.findByPk(1, {
  include: [{ model: User, as: "author" }],
});
// post.author → { id: 1, name: "Ravi" }
```

### ⚠️ Important Rule: Always define BOTH sides!

```typescript
// ✅ CORRECT — Define both sides
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "author" });

// ❌ WRONG — Only one side defined (queries will fail)
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
// Missing: Post.belongsTo(...)
```

---

### 🔹 belongsToMany

**"Table A connects to Table C through Table B"** — Many-to-Many via a junction table.

```typescript
// Users can borrow many Books (through BorrowedBook junction table)
User.belongsToMany(Book, {
  through: BorrowedBook,    // Junction table model
  foreignKey: "userId",     // FK in junction pointing to User
  otherKey: "bookId",       // FK in junction pointing to Book
  as: "books",              // Alias
});

// Inverse: Books can be borrowed by many Users
Book.belongsToMany(User, {
  through: BorrowedBook,
  foreignKey: "bookId",
  otherKey: "userId",
  as: "users",
});

// Usage:
const user = await User.findByPk(1, {
  include: [{ model: Book, as: "books", through: { attributes: [] } }],
});
// user.books → [{ id: 1, title: "JS Guide" }, { id: 2, title: "TS Pro" }]
```

### Summary Table

| Method          | Direction | FK Location | Example                       |
|-----------------|-----------|-------------|-------------------------------|
| `hasOne`        | A → B     | In B        | User.hasOne(Profile)          |
| `hasMany`       | A → B[]   | In B        | User.hasMany(Post)            |
| `belongsTo`     | B → A     | In B        | Post.belongsTo(User)          |
| `belongsToMany` | A ↔ C     | In junction | User.belongsToMany(Book)      |

### Visual: How associations connect

```
  hasOne / hasMany                    belongsToMany
  ─────────────────                   ────────────────────

  ┌───────┐  FK in B   ┌───────┐     ┌───────┐  ┌─────────┐  ┌───────┐
  │   A   │ ──────────►│   B   │     │   A   │──│ Junction│──│   C   │
  │       │            │       │     │       │  │  Table  │  │       │
  │       │◄────────── │       │     │       │──│         │──│       │
  └───────┘  belongsTo └───────┘     └───────┘  └─────────┘  └───────┘
```

---

## 📌 Associations in This Project

Here is exactly how the associations work in this library project:

```typescript
// File: src/models/borrowed_book.models.ts

// ===== One-to-Many: User → BorrowedBook =====
User.hasMany(BorrowedBook, {
  foreignKey: "userId",
  as: "borrowedRecords",
  onDelete: "CASCADE",        // ← Cascade delete!
});
BorrowedBook.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

// ===== One-to-Many: Book → BorrowedBook =====
Book.hasMany(BorrowedBook, {
  foreignKey: "bookId",
  as: "borrowedRecords",
  onDelete: "CASCADE",
});
BorrowedBook.belongsTo(Book, {
  foreignKey: "bookId",
  as: "book",
});

// ===== Many-to-Many: User ↔ Book =====
User.belongsToMany(Book, {
  through: BorrowedBook,
  foreignKey: "userId",
  otherKey: "bookId",
  as: "books",
});
Book.belongsToMany(User, {
  through: BorrowedBook,
  foreignKey: "bookId",
  otherKey: "userId",
  as: "users",
});
```

### Why both hasMany AND belongsToMany?

| Association               | Use Case                                     |
|---------------------------|----------------------------------------------|
| `User.hasMany(BorrowedBook)` | When you need to query `BorrowedBook` records directly (with timestamps, extra fields) |
| `User.belongsToMany(Book)`   | When you want to get the `Book` objects directly (skipping the junction table fields)   |

---

## 🔄 Sync vs Migration

This is one of the most confusing topics for beginners. Here's the difference:

| Feature         | `sequelize.sync()`              | Migrations                         |
|-----------------|---------------------------------|------------------------------------|
| **What**        | Auto-creates/alters tables      | Manual SQL scripts for changes     |
| **When to use** | Development / learning          | Production / team projects         |
| **Control**     | Low (Sequelize decides)          | Full (you write every change)      |
| **Reversible**  | No                              | Yes (up/down functions)            |
| **Data safety** | ⚠️ Can lose data with `force`  | ✅ Safe, controlled changes        |
| **Version control** | No history                 | Full history of every change       |

---

## 🔄 Sequelize Sync

`sequelize.sync()` automatically **creates tables** from your models.

### Three modes:

```typescript
// 1. sync() — Create tables if they don't exist (does nothing if they exist)
await sequelize.sync();

// 2. sync({ alter: true }) — Alter existing tables to match model
// Adds new columns, changes types, BUT tries to keep data
await sequelize.sync({ alter: true });

// 3. sync({ force: true }) — DROP all tables and recreate
// ⚠️ DANGER: Deletes ALL data!
await sequelize.sync({ force: true });
```

### How sync works (behind the scenes):

```
Your Model (TypeScript)              →    Database Table (SQL)
─────────────────────                     ────────────────────

class User extends Model {                CREATE TABLE users (
  id: number;                   sync()      id SERIAL PRIMARY KEY,
  name: string;               ────────►     name VARCHAR(255) NOT NULL,
  email: string;                            email VARCHAR(255) UNIQUE NOT NULL,
}                                           "createdAt" TIMESTAMP,
                                            "updatedAt" TIMESTAMP
                                          );
```

### Sync individual models vs all:

```typescript
// Sync ALL models at once
await sequelize.sync({ alter: true });

// Sync just ONE model
await User.sync({ alter: true });
```

### ⚠️ When NOT to use sync:
- **Production apps** — Use migrations instead
- **Team projects** — Everyone's DB could get out of sync
- **When you have important data** — `force: true` deletes everything

---

## 📦 Sequelize Migrations

Migrations are **version-controlled** database changes. Think of them as **"git for your database schema"**.

### Why Migrations?

```
Without migrations:                    With migrations:
───────────────────                    ─────────────────
"Hey, I added a column,               migration file: 20240101-add-age-to-users.js
  please run sync()"                   Everyone runs: npx sequelize db:migrate
  "Which column?"                      Result: Everyone's DB is identical ✅
  "What type?"
  "I lost my data!" 😱
```

### Setting up migrations (Sequelize CLI):

```bash
# Install the CLI
npm install --save-dev sequelize-cli

# Initialize the migration structure
npx sequelize init
```

This creates:
```
project/
├── config/
│   └── config.json          # DB credentials for dev/test/prod
├── migrations/               # Migration files go here
├── models/                   # Model definitions
└── seeders/                  # Seed data
```

### Creating a migration:

```bash
npx sequelize migration:generate --name create-users-table
```

This creates a file like `20240101120000-create-users-table.js`:

```javascript
module.exports = {
  // UP = Apply the change
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("users", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  // DOWN = Reverse the change
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("users");
  },
};
```

### Running migrations:

```bash
# Apply all pending migrations
npx sequelize db:migrate

# Undo the last migration
npx sequelize db:migrate:undo

# Undo ALL migrations
npx sequelize db:migrate:undo:all
```

### Adding a column with migration:

```bash
npx sequelize migration:generate --name add-phone-to-users
```

```javascript
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("users", "phone", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },
  down: async (queryInterface) => {
    await queryInterface.removeColumn("users", "phone");
  },
};
```

### Sync vs Migration — When to use what?

```
┌─────────────────────────────────────────────────┐
│                                                 │
│   Learning / Prototyping?  ────► sync()         │
│                                                 │
│   Production / Team?      ────► Migrations      │
│                                                 │
│   This project?           ────► sync({ alter }) │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 📝 CRUD Queries

### CREATE — Insert rows

```typescript
// Create a single record
const user = await User.create({ name: "Ravi", email: "ravi@gmail.com" });

// Create multiple records at once
const users = await User.bulkCreate([
  { name: "Ravi", email: "ravi@gmail.com" },
  { name: "Priya", email: "priya@gmail.com" },
]);
```

### READ — Fetch rows

```typescript
// Find all
const users = await User.findAll();

// Find with conditions (WHERE clause)
const users = await User.findAll({
  where: { name: "Ravi" },
});

// Find by primary key
const user = await User.findByPk(1);

// Find one (first match)
const user = await User.findOne({
  where: { email: "ravi@gmail.com" },
});

// Count records
const count = await User.count();
const count = await User.count({ where: { name: "Ravi" } });
```

### UPDATE — Modify rows

```typescript
// Method 1: Find then update
const user = await User.findByPk(1);
user.name = "Updated Name";
await user.save();

// Method 2: Direct update (returns [affectedCount])
const [count] = await User.update(
  { name: "Updated Name" },           // New values
  { where: { id: 1 } },               // Condition
);
```

### DELETE — Remove rows

```typescript
// Method 1: Find then destroy
const user = await User.findByPk(1);
await user.destroy();

// Method 2: Direct delete (returns count of deleted rows)
const count = await User.destroy({
  where: { id: 1 },
});
```

---

## 🔍 Finder Methods

```typescript
import { Op } from "@sequelize/core";

// ===== WHERE CONDITIONS =====

// Equal
await User.findAll({ where: { name: "Ravi" } });
// SQL: WHERE name = 'Ravi'

// Not Equal
await User.findAll({ where: { name: { [Op.ne]: "Ravi" } } });
// SQL: WHERE name != 'Ravi'

// Greater Than / Less Than
await Student.findAll({ where: { age: { [Op.gt]: 18 } } });
// SQL: WHERE age > 18

await Student.findAll({ where: { age: { [Op.between]: [18, 25] } } });
// SQL: WHERE age BETWEEN 18 AND 25

// LIKE (pattern matching)
await User.findAll({ where: { name: { [Op.like]: "Ra%" } } });
// SQL: WHERE name LIKE 'Ra%'

// IN
await User.findAll({ where: { id: { [Op.in]: [1, 2, 3] } } });
// SQL: WHERE id IN (1, 2, 3)

// AND
await User.findAll({
  where: {
    [Op.and]: [
      { name: "Ravi" },
      { email: "ravi@gmail.com" },
    ],
  },
});
// SQL: WHERE name = 'Ravi' AND email = 'ravi@gmail.com'

// OR
await User.findAll({
  where: {
    [Op.or]: [
      { name: "Ravi" },
      { name: "Priya" },
    ],
  },
});
// SQL: WHERE name = 'Ravi' OR name = 'Priya'

// ===== ORDER, LIMIT, OFFSET =====

await User.findAll({
  order: [["name", "ASC"]],    // ORDER BY name ASC
  limit: 10,                   // LIMIT 10
  offset: 20,                  // OFFSET 20 (skip first 20)
});

// ===== SELECT specific columns =====

await User.findAll({
  attributes: ["name", "email"],   // Only return name and email
});
// SQL: SELECT name, email FROM users

// ===== findAndCountAll (for pagination) =====
const { rows, count } = await User.findAndCountAll({
  where: { name: { [Op.like]: "R%" } },
  limit: 10,
  offset: 0,
});
// rows = the data, count = total matching records
```

### All Operators

| Operator        | SQL Equivalent        | Example                              |
|-----------------|-----------------------|--------------------------------------|
| `Op.eq`         | `=`                   | `{ [Op.eq]: 5 }`                    |
| `Op.ne`         | `!=`                  | `{ [Op.ne]: 5 }`                    |
| `Op.gt`         | `>`                   | `{ [Op.gt]: 5 }`                    |
| `Op.gte`        | `>=`                  | `{ [Op.gte]: 5 }`                   |
| `Op.lt`         | `<`                   | `{ [Op.lt]: 5 }`                    |
| `Op.lte`        | `<=`                  | `{ [Op.lte]: 5 }`                   |
| `Op.between`    | `BETWEEN`             | `{ [Op.between]: [1, 10] }`         |
| `Op.like`       | `LIKE`                | `{ [Op.like]: "%ravi%" }`           |
| `Op.iLike`      | `ILIKE` (PG only)     | `{ [Op.iLike]: "%ravi%" }`          |
| `Op.in`         | `IN`                  | `{ [Op.in]: [1, 2, 3] }`            |
| `Op.notIn`      | `NOT IN`              | `{ [Op.notIn]: [1, 2] }`            |
| `Op.is`         | `IS`                  | `{ [Op.is]: null }`                 |
| `Op.and`        | `AND`                 | `{ [Op.and]: [{...}, {...}] }`       |
| `Op.or`         | `OR`                  | `{ [Op.or]: [{...}, {...}] }`        |

---

## 🔗 SQL Joins — Theory

**Joins** combine rows from two or more tables based on a related column.

### Sample Data for Examples

```
users table:                    books table:                   borrowed_books table:
┌────┬───────┐                  ┌────┬────────────┐            ┌────────┬────────┐
│ id │ name  │                  │ id │ title      │            │ userId │ bookId │
├────┼───────┤                  ├────┼────────────┤            ├────────┼────────┤
│ 1  │ Ravi  │                  │ 1  │ JS Guide   │            │ 1      │ 1      │
│ 2  │ Priya │                  │ 2  │ TS Pro     │            │ 1      │ 2      │
│ 3  │ Amit  │                  │ 3  │ React Book │            │ 2      │ 1      │
└────┴───────┘                  └────┴────────────┘            └────────┴────────┘
```

### INNER JOIN

Returns only rows that have **matching values in BOTH tables**.

```sql
SELECT users.name, books.title
FROM users
INNER JOIN borrowed_books ON users.id = borrowed_books.userId
INNER JOIN books ON borrowed_books.bookId = books.id;
```

```
Result:
┌───────┬────────────┐
│ name  │ title      │
├───────┼────────────┤
│ Ravi  │ JS Guide   │  ← Ravi borrowed JS Guide
│ Ravi  │ TS Pro     │  ← Ravi borrowed TS Pro
│ Priya │ JS Guide   │  ← Priya borrowed JS Guide
└───────┴────────────┘
Note: Amit is NOT shown (he didn't borrow any book)
      React Book is NOT shown (nobody borrowed it)
```

```
Visual:
     Table A          Table B
   ┌─────────┐     ┌─────────┐
   │         │     │         │
   │    ┌────┼─────┼────┐    │
   │    │████│█████│████│    │
   │    └────┼─────┼────┘    │
   │         │     │         │
   └─────────┘     └─────────┘
         ████ = INNER JOIN result
```

---

### LEFT JOIN (LEFT OUTER JOIN)

Returns **all rows from the left table**, and matching rows from the right table. If no match, fills with NULL.

```sql
SELECT users.name, books.title
FROM users
LEFT JOIN borrowed_books ON users.id = borrowed_books.userId
LEFT JOIN books ON borrowed_books.bookId = books.id;
```

```
Result:
┌───────┬────────────┐
│ name  │ title      │
├───────┼────────────┤
│ Ravi  │ JS Guide   │
│ Ravi  │ TS Pro     │
│ Priya │ JS Guide   │
│ Amit  │ NULL       │  ← Amit appears, but has no book (NULL)
└───────┴────────────┘
```

```
Visual:
     Table A          Table B
   ┌─────────┐     ┌─────────┐
   │█████████│     │         │
   │████┌────┼─────┼────┐    │
   │████│████│█████│████│    │
   │████└────┼─────┼────┘    │
   │█████████│     │         │
   └─────────┘     └─────────┘
    █████████ = LEFT JOIN result (ALL of left + matching right)
```

---

### RIGHT JOIN (RIGHT OUTER JOIN)

Returns **all rows from the right table**, and matching rows from the left table. If no match, fills with NULL.

```sql
SELECT users.name, books.title
FROM users
RIGHT JOIN borrowed_books ON users.id = borrowed_books.userId
RIGHT JOIN books ON borrowed_books.bookId = books.id;
```

```
Result:
┌───────┬────────────┐
│ name  │ title      │
├───────┼────────────┤
│ Ravi  │ JS Guide   │
│ Ravi  │ TS Pro     │
│ Priya │ JS Guide   │
│ NULL  │ React Book │  ← React Book appears, but no user borrowed it
└───────┴────────────┘
```

```
Visual:
     Table A          Table B
   ┌─────────┐     ┌─────────┐
   │         │     │█████████│
   │    ┌────┼─────┼────┐████│
   │    │████│█████│████│████│
   │    └────┼─────┼────┘████│
   │         │     │█████████│
   └─────────┘     └─────────┘
              █████████ = RIGHT JOIN result (matching left + ALL of right)
```

---

### FULL OUTER JOIN

Returns **all rows from both tables**. If no match, fills with NULL.

```sql
SELECT users.name, books.title
FROM users
FULL OUTER JOIN borrowed_books ON users.id = borrowed_books.userId
FULL OUTER JOIN books ON borrowed_books.bookId = books.id;
```

```
Result:
┌───────┬────────────┐
│ name  │ title      │
├───────┼────────────┤
│ Ravi  │ JS Guide   │
│ Ravi  │ TS Pro     │
│ Priya │ JS Guide   │
│ Amit  │ NULL       │  ← Amit (no book)
│ NULL  │ React Book │  ← React Book (no borrower)
└───────┴────────────┘
```

```
Visual:
     Table A          Table B
   ┌─────────┐     ┌─────────┐
   │█████████│     │█████████│
   │████┌────┼─────┼────┐████│
   │████│████│█████│████│████│
   │████└────┼─────┼────┘████│
   │█████████│     │█████████│
   └─────────┘     └─────────┘
    █████████████████████████ = FULL OUTER JOIN (ALL from both)
```

### Joins Summary

| Join Type       | Left Table | Right Table | No Match           |
|-----------------|------------|-------------|-------------------|
| INNER JOIN      | Matching   | Matching    | Row excluded       |
| LEFT JOIN       | **ALL**    | Matching    | NULL on right side |
| RIGHT JOIN      | Matching   | **ALL**     | NULL on left side  |
| FULL OUTER JOIN | **ALL**    | **ALL**     | NULL on both sides |

---

## 🔗 Joins in Sequelize (include)

In Sequelize, you **don't write SQL joins**. Instead, you use the `include` option, which generates JOINs based on your defined associations.

### INNER JOIN (required: true)

```typescript
// Get only users who have borrowed at least one book
const users = await User.findAll({
  include: [
    {
      model: BorrowedBook,
      as: "borrowedRecords",
      required: true,         // ← This makes it an INNER JOIN
    },
  ],
});
// SQL: SELECT ... FROM users INNER JOIN borrowed_books ON ...
```

### LEFT JOIN (required: false — default)

```typescript
// Get ALL users, with their borrowed books (or NULL if none)
const users = await User.findAll({
  include: [
    {
      model: BorrowedBook,
      as: "borrowedRecords",
      required: false,         // ← LEFT JOIN (this is the default)
    },
  ],
});
// SQL: SELECT ... FROM users LEFT OUTER JOIN borrowed_books ON ...
```

### RIGHT JOIN

Sequelize doesn't directly support `RIGHT JOIN`. Instead, reverse the query:

```typescript
// Instead of RIGHT JOIN users on borrowed_books,
// do LEFT JOIN borrowed_books on users (flip the tables)
const borrowedBooks = await BorrowedBook.findAll({
  include: [
    {
      model: User,
      as: "user",
      required: false,
    },
  ],
});
```

### Nested includes (multi-level JOINs)

```typescript
// Get users → their borrowed records → with book details
const users = await User.findAll({
  include: [
    {
      model: BorrowedBook,
      as: "borrowedRecords",
      include: [
        {
          model: Book,
          as: "book",          // Nested include
        },
      ],
    },
  ],
});
```

### Using belongsToMany (cleaner for M:M)

```typescript
// Get user with their borrowed books directly (skips junction table details)
const user = await User.findByPk(1, {
  include: [
    {
      model: Book,
      as: "books",
      through: { attributes: [] },   // Hides junction table fields
    },
  ],
});
// Result: { id: 1, name: "Ravi", books: [{ id: 1, title: "JS Guide" }, ...] }
```

### include summary

| Option                    | Effect                              |
|---------------------------|-------------------------------------|
| `required: true`          | INNER JOIN (only matching rows)     |
| `required: false`         | LEFT JOIN (all from parent + match) |
| `through: { attributes: [] }` | Hide junction table columns    |
| `attributes: []`          | Don't include child's columns       |
| `where: { ... }`          | Filter on the joined table          |
| Nested `include: [...]`   | Multi-level JOINs                   |

---

## 💥 Cascade Delete

When you delete a parent record, cascade delete **automatically deletes** all related child records.

### How it's configured in this project:

```typescript
// In borrowed_book.models.ts:

User.hasMany(BorrowedBook, {
  foreignKey: "userId",
  as: "borrowedRecords",
  onDelete: "CASCADE",         // ← When user is deleted, delete their borrow records
});
```

### What happens:

```
Before deleting User (id: 1):

users:                     borrowed_books:
┌────┬──────┐              ┌────────┬────────┐
│ id │ name │              │ userId │ bookId │
├────┼──────┤              ├────────┼────────┤
│ 1  │ Ravi │              │ 1      │ 1      │  ← Will be deleted
│ 2  │ Priya│              │ 1      │ 2      │  ← Will be deleted
└────┴──────┘              │ 2      │ 1      │  ← Stays (different user)
                           └────────┴────────┘

After: DELETE FROM users WHERE id = 1;

users:                     borrowed_books:
┌────┬──────┐              ┌────────┬────────┐
│ id │ name │              │ userId │ bookId │
├────┼──────┤              ├────────┼────────┤
│ 2  │ Priya│              │ 2      │ 1      │
└────┴──────┘              └────────┴────────┘
```

### onDelete options:

| Value          | Behavior                                         |
|----------------|--------------------------------------------------|
| `CASCADE`      | Delete child records when parent is deleted       |
| `SET NULL`     | Set foreign key to NULL when parent is deleted    |
| `SET DEFAULT`  | Set foreign key to default value                  |
| `RESTRICT`     | Prevent deletion if child records exist           |
| `NO ACTION`    | Same as RESTRICT (default)                        |

---

## 🔧 Raw Queries

Sometimes you need to write raw SQL. Sequelize supports it:

```typescript
import { QueryTypes } from "@sequelize/core";

// SELECT query
const users = await sequelize.query(
  "SELECT * FROM users WHERE name = :name",
  {
    replacements: { name: "Ravi" },
    type: QueryTypes.SELECT,
  },
);

// INSERT query
await sequelize.query(
  "INSERT INTO users (name, email) VALUES (:name, :email)",
  {
    replacements: { name: "Ravi", email: "ravi@gmail.com" },
    type: QueryTypes.INSERT,
  },
);

// Using the literal method for complex expressions
import { fn, col, literal } from "@sequelize/core";

const result = await User.findAll({
  attributes: [
    "id",
    "name",
    [fn("COUNT", col("borrowedRecords.id")), "borrowCount"],
  ],
  include: [{ model: BorrowedBook, as: "borrowedRecords", attributes: [] }],
  group: ["User.id"],
  having: literal('COUNT("borrowedRecords"."id") > 2'),
});
```

---

## ❌ Common Errors & Fixes

### 1. "SequelizeEagerLoadingError: X is not associated to Y"

**Cause:** You used `include` but didn't define the association.

```typescript
// ❌ Error: You did this...
const users = await User.findAll({ include: [BorrowedBook] });
// ...but didn't define User.hasMany(BorrowedBook)

// ✅ Fix: Define both sides of the association
User.hasMany(BorrowedBook, { foreignKey: "userId", as: "borrowedRecords" });
BorrowedBook.belongsTo(User, { foreignKey: "userId", as: "user" });
```

### 2. "SequelizeUniqueConstraintError"

**Cause:** Trying to insert a duplicate value in a UNIQUE column.

```typescript
// ❌ Error: Email already exists
await User.create({ name: "Ravi", email: "ravi@gmail.com" }); // 1st time OK
await User.create({ name: "Ravi2", email: "ravi@gmail.com" }); // 2nd time ERROR!

// ✅ Fix: Check before creating, or use findOrCreate
const [user, created] = await User.findOrCreate({
  where: { email: "ravi@gmail.com" },
  defaults: { name: "Ravi" },
});
```

### 3. "column X does not exist"

**Cause:** Model definition doesn't match the database table.

```typescript
// ✅ Fix: Run sync to update the table
await sequelize.sync({ alter: true });
```

### 4. Alias mismatch error

**Cause:** The `as` alias in `include` doesn't match the association definition.

```typescript
// ❌ Error
User.hasMany(BorrowedBook, { as: "borrowedRecords" });
User.findAll({ include: [{ model: BorrowedBook, as: "borrows" }] }); // Wrong alias!

// ✅ Fix: Use the SAME alias
User.findAll({ include: [{ model: BorrowedBook, as: "borrowedRecords" }] });
```

### 5. Circular dependency errors

**Cause:** File A imports File B, and File B imports File A.

```typescript
// ✅ Fix: Define associations in a separate file or at the bottom of one model file
// In this project, all associations are defined in borrowed_book.models.ts
```

---

## 📋 Cheat Sheet

### Quick Reference

```typescript
// ========== CONNECTION ==========
const sequelize = new Sequelize({ dialect: PostgresDialect, ... });
await sequelize.authenticate();          // Test connection
await sequelize.sync({ alter: true });   // Sync models → tables

// ========== MODEL ==========
class User extends Model {}
User.init({ name: DataTypes.STRING }, { sequelize, tableName: "users" });

// ========== CRUD ==========
await User.create({ name: "Ravi" });          // INSERT
await User.findAll();                          // SELECT *
await User.findByPk(1);                       // SELECT WHERE id = 1
await User.findOne({ where: { name: "R" } }); // SELECT WHERE name LIMIT 1
await User.update({ name: "X" }, { where: { id: 1 } }); // UPDATE
await User.destroy({ where: { id: 1 } });     // DELETE

// ========== ASSOCIATIONS ==========
A.hasOne(B, { foreignKey: "aId" });            // 1:1 (FK in B)
A.hasMany(B, { foreignKey: "aId" });           // 1:M (FK in B)
B.belongsTo(A, { foreignKey: "aId" });         // Inverse of hasOne/hasMany
A.belongsToMany(C, { through: B });            // M:M (junction table B)

// ========== INCLUDE (JOINS) ==========
await User.findAll({
  include: [{ model: Book, as: "books", required: true }],  // INNER JOIN
});
await User.findAll({
  include: [{ model: Book, as: "books", required: false }], // LEFT JOIN
});

// ========== OPERATORS ==========
import { Op } from "@sequelize/core";
{ [Op.gt]: 5 }        // > 5
{ [Op.like]: "%r%" }   // LIKE '%r%'
{ [Op.in]: [1,2,3] }   // IN (1,2,3)
{ [Op.and]: [...] }     // AND
{ [Op.or]: [...] }      // OR

// ========== AGGREGATE ==========
await User.count();
await User.max("age");
await User.min("age");
await User.sum("age");
```

### File Structure Reference

```
node_modules
src/
├── config/
│   └── db.config.ts              # Sequelize instance + DB connection
├── models/
│   ├── users.models.ts           # User model (id, name, email)
│   ├── books.models.ts           # Book model (id, title, author, category)
│   ├── borrowed_book.models.ts   # Junction table + ALL associations
│   └── student.models.ts         # Student model (separate)
├── controller/
│   ├── user.controller.ts        # User CRUD handlers
│   ├── book.controller.ts        # Book CRUD handlers
│   ├── borrowBook.controller.ts  # Borrow/Return/Query handlers
│   └── student.controller.ts     # Student CRUD handlers
├── routes/
│   ├── index.route.ts            # Main router (combines all routes)
│   ├── user.route.ts             # User endpoints
│   ├── book.route.ts             # Book + Borrow endpoints
│   └── student.route.ts          # Student endpoints
├── middleware/
│   └── error.middleware.ts       # Global error handler (Sequelize errors)
├── utils/
│   └── ApiError.ts               # Custom error class
├── app.ts                        # Express app setup
└── index.ts                      # Entry point (connect DB + sync + start server)
.env
package.json
tsconfig.json
```

---

## 📚 Further Reading

- [Sequelize v7 Documentation](https://sequelize.org/docs/v7/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/)

---

> **Made for learning purposes** — Feel free to experiment, break things, and learn! 🚀
