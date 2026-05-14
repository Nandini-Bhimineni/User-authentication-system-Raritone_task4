# User Authentication System – Backend Internship Tasks

## Developed By

**Nandini Bhimineni**
Backend Developer Intern
Email: [Yoganandini9@gmail.com](mailto:Yoganandini9@gmail.com)

---

# Project Overview

This project is a complete User Authentication System developed as part of Backend Internship Day 4 Tasks. The project demonstrates backend development concepts using Node.js, Express.js, MongoDB, Mongoose, and bcryptjs.

The authentication system includes:

* User Registration API
* User Login API
* User Management APIs
* Validation and Security Features
* Password Encryption using bcryptjs
* MongoDB Database Integration
* REST API Testing using Postman

The main goal of this project is to understand how backend authentication systems work in real-world web applications while implementing secure coding practices.

---

# Technologies Used

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| Node.js      | Backend runtime environment         |
| Express.js   | Web application framework           |
| MongoDB      | Database for storing user data      |
| Mongoose     | MongoDB object modeling             |
| bcryptjs     | Password hashing and security       |
| Postman      | API testing tool                    |
| VS Code      | Development environment             |
| Git & GitHub | Version control and project hosting |

---

# Project Structure

```bash id="n7x4f2"
User-Authentication-System/
│
├── node_modules/
├── models/
│   └── User.js
│
├── db.js
├── server.js
├── package.json
└── package-lock.json
```

---

# Project Workflow

1. User sends registration request.
2. Server validates input fields.
3. Password is encrypted using bcryptjs.
4. User data is stored in MongoDB.
5. User logs into the system.
6. Server checks whether the user exists.
7. Password is compared with hashed password.
8. Login success or error response is returned.
9. Admin can fetch all users.
10. Admin can delete users using MongoDB ID.

---

# MongoDB Database Connection

## db.js

The `db.js` file is responsible for connecting the backend server with MongoDB using Mongoose.

### Responsibilities

* Establish MongoDB connection
* Handle database connectivity
* Display connection success message
* Ensure backend and database communication

### Database Used

MongoDB is used to store:

* User names
* User emails
* Hashed passwords

---

# User Model

## User.js

The `User.js` file contains the schema structure for storing user data inside MongoDB.

### Schema Fields

```bash id="d2mq0k"
name
email
password
```

### Purpose

* Defines user document structure
* Ensures proper data organization
* Helps manage MongoDB collections efficiently

---

# Task 1 — User Registration API

## Objective

Create a secure user registration API that stores user information inside MongoDB.

---

# API Endpoint

```bash id="k7v1z3"
POST /register
```

---

# Input Fields

| Field    | Description           |
| -------- | --------------------- |
| name     | User full name        |
| email    | User email address    |
| password | User account password |

---

# Registration Process

1. User sends registration data.
2. Server validates all fields.
3. Checks whether email already exists.
4. Password is hashed using bcryptjs.
5. User data is saved into MongoDB.
6. Success response is returned.

---

# Password Encryption

Passwords are not stored in plain text.

Before storing user data in MongoDB, the password is encrypted using bcryptjs hashing.

### bcryptjs Benefits

* Protects user credentials
* Prevents password exposure
* Improves authentication security

---

# Sample Registered Users

The following users were also registered and stored in MongoDB for testing:

* Nandu
* Nandini
* Priyanka
* Hrishi Teja
* Kireety
* Yashawini
* Akshith

Each user was stored along with:

* Email ID
* Encrypted Password

---

# Success Response

```bash id="u8m6fw"
User Registered Successfully
```

---

# Task 2 — User Login API

## Objective

Create a login API to authenticate registered users securely.

---

# API Endpoint

```bash id="x5f4an"
POST /login
```

---

# Input Fields

| Field    | Description      |
| -------- | ---------------- |
| email    | Registered email |
| password | User password    |

---

# Login Process

1. User enters email and password.
2. Server checks MongoDB for registered email.
3. If user exists, password comparison begins.
4. bcryptjs.compare() compares entered password with hashed password.
5. Proper login response is returned.

---

# Checking User in MongoDB

The following method is used:

```bash id="7iv8kt"
User.findOne()
```

### Purpose

* Searches MongoDB database
* Checks matching email
* Returns user data if found
* Returns null if user does not exist

---

# Password Comparison

The entered password is compared using:

```bash id="ynv6jo"
bcrypt.compare()
```

### Result

| Condition          | Response         |
| ------------------ | ---------------- |
| Password Match     | Login Successful |
| Password Incorrect | Invalid Password |
| User Not Found     | User Not Found   |

---

# Login Responses

## Successful Login

```bash id="g7i3vf"
Login Successful
```

## Invalid Password

```bash id="kp2t9q"
Invalid Password
```

## User Not Found

```bash id="r9v3dk"
User Not Found
```

---

# Task 3 — User Management APIs

## Objective

Create APIs for viewing and deleting users from MongoDB.

---

# GET Users API

## Endpoint

```bash id="x2m7wp"
GET /users
```

---

# Functionality

1. Fetches all registered users from MongoDB.
2. Uses:

```bash id="v0n1qf"
User.find()
```

3. Returns all users as JSON data.

---

# Purpose

* Helps manage registered users
* Displays all stored user records
* Useful for admin operations

---

# Returned User Details

* Name
* Email
* Encrypted Password

---

# DELETE User API

## Endpoint

```bash id="h4r8nt"
DELETE /user/:id
```

---

# Functionality

1. Receives user ID through URL parameter.
2. Uses MongoDB delete method.
3. Deletes matching user from database.
4. Returns deletion success message.

---

# MongoDB Delete Method Used

```bash id="v7z6po"
findByIdAndDelete()
```

---

# User ID Access

```bash id="v2q6ul"
req.params.id
```

---

# Success Response

```bash id="u2g9jw"
User deleted successfully
```

---

# Invalid ID Condition

If an invalid ID is provided:

* No user will be deleted
* Database remains unchanged

---

# API Testing Using Postman

All APIs were tested successfully using Postman.

---

# APIs Tested

| API       | Method |
| --------- | ------ |
| /register | POST   |
| /login    | POST   |
| /users    | GET    |
| /user/:id | DELETE |

---

# Postman Testing Benefits

* Checks API functionality
* Verifies request and response handling
* Tests MongoDB operations
* Ensures authentication works correctly

---

# Task 4 — Validation & Security

## Objective

Implement validation and security features for safe authentication.

---

# 1. Duplicate Email Validation

Before registration, the system checks whether the email already exists using:

```bash id="q3r5tw"
User.findOne({ email })
```

---

# Duplicate Email Response

```bash id="k5f8ye"
Email already registered
```

---

# Purpose

* Prevents duplicate accounts
* Maintains unique user registrations
* Improves database consistency

---

# 2. Empty Field Validation

The server validates whether:

* name
* email
* password

are properly entered.

---

# Empty Field Response

```bash id="y4z7lm"
All fields are required
```

---

# Purpose

* Prevents incomplete registrations
* Improves data accuracy
* Avoids invalid database entries

---

# 3. Password Length Validation

Passwords must contain at least 6 characters.

---

# Validation Response

```bash id="o8r2mv"
Password must be at least 6 characters
```

---

# Purpose

* Prevents weak passwords
* Enhances account security
* Encourages stronger authentication

---

# 4. Proper Error Handling

Meaningful error messages are returned during authentication.

---

# Error Messages

## User Not Found

```bash id="u9k5tx"
User Not Found
```

## Invalid Password

```bash id="v5m1rw"
Invalid Password
```

## Login Successful

```bash id="j7q8nd"
Login Successful
```

---

# Purpose

* Improves user experience
* Helps users understand issues clearly
* Makes debugging easier

---

# Security Features Implemented

* Password hashing using bcryptjs
* MongoDB database integration
* Duplicate email prevention
* Empty field validation
* Password length validation
* Secure authentication system
* User management APIs
* Proper error handling
* REST API testing using Postman

---

# Learning Outcomes

Through this project, the following backend concepts were learned and implemented:

* REST API development
* MongoDB database integration
* User authentication system
* Password encryption
* Backend validation
* CRUD operations
* API testing using Postman
* Express.js routing
* Mongoose schema modeling
* Secure coding practices

---

# Future Enhancements

The following features can be added in future versions:

* JWT Authentication
* Email Verification
* Forgot Password Feature
* OTP Authentication
* Role-Based Access Control
* Authentication Tokens
* Admin Dashboard
* Profile Management

---

# Conclusion

This project successfully demonstrates the implementation of a secure User Authentication System using Node.js, Express.js, MongoDB, Mongoose, and bcryptjs.

The project includes:

* User Registration API
* User Login API
* User Management APIs
* Validation and Security Features
* MongoDB Integration
* Password Encryption
* REST API Testing

This internship task provided practical experience in backend development, authentication systems, database management, API creation, and secure coding practices used in real-world applications.
