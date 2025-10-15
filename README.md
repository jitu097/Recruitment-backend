<div align="center">

# 🚀 Recruitment Management System

### Professional Backend API for Modern Recruitment Solutions

[![Node.js](https://img.shields.io/badge/Node.js-v14%2B-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-blue.svg)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue.svg)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748.svg)](https://www.prisma.io/)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Security Features](#-security-features)
- [Project Structure](#-project-structure)
- [Development Guide](#-development-guide)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The **Recruitment Management System** is an enterprise-grade backend API designed to streamline recruitment processes for modern organizations. Built with scalability and security in mind, this system provides comprehensive features for managing job postings, applicant profiles, and recruitment workflows.

### What Makes This System Unique?

- **Intelligent Resume Parsing**: Automated extraction of candidate information using AI-powered API
- **Role-Based Access Control**: Separate interfaces for administrators and applicants
- **Secure Authentication**: Industry-standard JWT-based authentication with bcrypt password hashing
- **RESTful API Design**: Clean, intuitive endpoints following REST principles
- **Type-Safe Database**: Prisma ORM for type-safe database operations
- **Production-Ready**: Comprehensive error handling, validation, and security measures

---

## ✨ Key Features

### For Administrators
- ✅ **Job Management**: Create, view, and manage job openings
- ✅ **Applicant Dashboard**: View all registered candidates and their profiles
- ✅ **Resume Access**: Access parsed resume data including skills, education, and experience
- ✅ **Application Tracking**: Monitor applications for each job posting
- ✅ **Detailed Analytics**: Track total applications and applicant statistics

### For Applicants
- ✅ **Profile Creation**: Register with comprehensive profile information
- ✅ **Resume Upload**: Upload resumes in PDF or DOCX format with automatic parsing
- ✅ **Job Discovery**: Browse all available job openings
- ✅ **One-Click Apply**: Simple application process with duplicate prevention
- ✅ **Profile Management**: Update and manage professional profile

### System Capabilities
- ✅ **Automated Data Extraction**: AI-powered resume parsing extracts skills, education, and work experience
- ✅ **File Validation**: Secure file upload with type and format validation
- ✅ **Duplicate Prevention**: Ensures applicants can only apply once per job
- ✅ **Comprehensive Logging**: Error tracking and monitoring capabilities
- ✅ **Scalable Architecture**: Built to handle growing user base and data volume

---

## 🛠 Technology Stack

### Backend Framework
| Technology | Purpose | Version |
|-----------|---------|---------|
| **Node.js** | Runtime Environment | v14+ |
| **Express.js** | Web Application Framework | v5.1.0 |
| **Prisma** | Next-Generation ORM | v6.17.1 |

### Database & Storage
| Technology | Purpose |
|-----------|---------|
| **PostgreSQL** | Primary Relational Database |
| **Prisma Client** | Type-Safe Database Access |

### Security & Authentication
| Technology | Purpose |
|-----------|---------|
| **JWT** | Token-Based Authentication |
| **Bcrypt** | Password Hashing Algorithm |
| **CORS** | Cross-Origin Resource Sharing |

### File Processing
| Technology | Purpose |
|-----------|---------|
| **Multer** | Multipart Form Data & File Upload |
| **APILayer Resume Parser** | AI-Powered Resume Data Extraction |

### Development Tools
| Technology | Purpose |
|-----------|---------|
| **Nodemon** | Auto-Restart Development Server |
| **dotenv** | Environment Variable Management |
| **Express Validator** | Input Validation |

---

## 🏗 Architecture

```
┌─────────────┐
│   Client    │ (Frontend Application)
└──────┬──────┘
       │ HTTP/HTTPS
       │
┌──────▼──────┐
│  Express    │ (API Layer)
│  Middleware │ - CORS
│             │ - Authentication
│             │ - Validation
└──────┬──────┘
       │
┌──────▼──────┐
│ Controllers │ (Business Logic)
│             │ - User Management
│             │ - Job Operations
│             │ - Resume Processing
└──────┬──────┘
       │
┌──────▼──────┐
│   Prisma    │ (ORM Layer)
│   Client    │
└──────┬──────┘
       │
┌──────▼──────┐
│ PostgreSQL  │ (Database)
│  Database   │
└─────────────┘

External Services:
┌──────────────┐
│ APILayer     │ (Resume Parser)
│ Resume API   │
└──────────────┘
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12.0 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** (v6.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** - [Download](https://git-scm.com/downloads)

### System Requirements
- **OS**: Windows 10+, macOS 10.15+, or Linux
- **RAM**: Minimum 2GB (4GB recommended)
- **Storage**: 500MB free space

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/recruitment-backend.git

# Navigate to project directory
cd recruitment-backend
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

This will install all required dependencies listed in `package.json`.

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```bash
# Copy the example environment file
cp .env.example .env
```

Configure the following environment variables in `.env`:

```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/recruitment_db"

# JWT Secret (Use a strong, random string)
JWT_SECRET="your_super_secret_jwt_key_change_this_in_production"

# Resume Parser API Key (APILayer)
PARSER_API_KEY="0bWeisRWoLj3UdXt3MXMSMWptYFIpQfS"

# Server Configuration
PORT=5000
NODE_ENV=development
```

⚠️ **Security Note**: 
- Never commit the `.env` file to version control
- Use strong, unique values for `JWT_SECRET` in production
- Consider using environment-specific API keys

### Step 4: Database Setup

```bash
# Create and apply database migrations
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

### Step 5: Verify Installation

```bash
# Start the development server
npm run dev

# You should see:
# 🚀 Server running on http://localhost:5000
```

Visit `http://localhost:5000` in your browser. You should see the API welcome message.

### Step 6: Test the API

```bash
# Test the welcome endpoint
curl http://localhost:5000/

# Expected response:
# {
#   "success": true,
#   "message": "🚀 Recruitment Management System API",
#   "version": "1.0.0",
#   ...
# }
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000
```

### Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

### Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📚 API Endpoints

### 🔐 Authentication Endpoints

#### 1. User Registration

**Endpoint:** `POST /signup`  
**Access:** Public  
**Description:** Create a new user account (Admin or Applicant)

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "SecureP@ssw0rd",
  "userType": "Applicant",
  "profileHeadline": "Full Stack Developer with 5 years experience",
  "address": "123 Main Street, San Francisco, CA 94102"
}
```

**Validation Rules:**
- `name`: Required, string
- `email`: Required, valid email format, unique
- `password`: Required, minimum 6 characters
- `userType`: Required, either "Admin" or "Applicant"
- `profileHeadline`: Optional, string
- `address`: Optional, string

**Success Response (200):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "userType": "Applicant",
      "profileHeadline": "Full Stack Developer with 5 years experience",
      "address": "123 Main Street, San Francisco, CA 94102",
      "createdAt": "2025-10-15T10:30:00.000Z"
    }
  }
}
```

**Error Responses:**
- `400` - Missing required fields or invalid userType
- `400` - Email already exists
- `500` - Server error

---

#### 2. User Login

**Endpoint:** `POST /login`  
**Access:** Public  
**Description:** Authenticate user and receive JWT token

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "SecureP@ssw0rd"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userType": "Applicant"
  }
}
```

**Token Information:**
- Type: JWT (JSON Web Token)
- Expiration: 24 hours
- Contains: User ID, User Type, Email

**Error Responses:**
- `400` - Missing email or password
- `404` - User not found
- `401` - Invalid credentials (wrong password)
- `500` - Server error

**Usage Example:**
```bash
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "SecureP@ssw0rd"
  }'
```

---

### 📄 Resume Management

#### 3. Upload Resume

**Endpoint:** `POST /uploadResume`  
**Access:** Authenticated (Applicant only)  
**Description:** Upload and automatically parse resume file

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- Field Name: `resume`
- File Type: PDF (`.pdf`) or DOCX (`.docx`)
- Max Size: No limit (consider adding in production)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Resume uploaded and parsed successfully",
  "data": {
    "profile": {
      "id": 1,
      "userId": 5,
      "resumeFileAddr": "https://cloud-storage.com/resumes/1699876543210-resume.pdf",
      "skills": "JavaScript, React, Node.js, PostgreSQL, AWS, Docker",
      "education": "MIT Computer Science, Stanford MBA",
      "experience": "Google - Senior Developer, Microsoft - Software Engineer",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+1-555-0123"
    }
  }
}
```

**Resume Parsing:**
The system automatically extracts:
- Personal information (name, email, phone)
- Skills and technologies
- Educational background
- Work experience and companies
- Dates and URLs (where available)

**Error Responses:**
- `400` - No file uploaded
- `400` - Invalid file type (only PDF and DOCX allowed)
- `401` - Unauthorized (no token)
- `403` - Forbidden (Admin users cannot upload resumes)
- `500` - Resume parsing failed
- `500` - Server error

**Usage Example (cURL):**
```bash
curl -X POST http://localhost:5000/uploadResume \
  -H "Authorization: Bearer <your_token>" \
  -F "resume=@/path/to/your/resume.pdf"
```

**Usage Example (Postman):**
1. Method: POST
2. URL: `http://localhost:5000/uploadResume`
3. Headers: `Authorization: Bearer <token>`
4. Body: form-data
   - Key: `resume` (Type: File)
   - Value: Select your resume file

---

### 💼 Job Management Endpoints

#### 4. Get All Jobs

**Endpoint:** `GET /jobs`  
**Access:** Authenticated (All users)  
**Description:** Retrieve list of all job openings

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Jobs fetched successfully",
  "data": {
    "jobs": [
      {
        "id": 1,
        "title": "Senior Backend Developer",
        "description": "We are looking for an experienced backend developer...",
        "companyName": "Tech Innovations Inc.",
        "postedOn": "2025-10-15T09:00:00.000Z",
        "totalApplications": 15,
        "postedBy": {
          "id": 2,
          "name": "HR Manager",
          "email": "hr@techinnovations.com"
        }
      },
      {
        "id": 2,
        "title": "Frontend Developer",
        "description": "Join our team to build amazing user interfaces...",
        "companyName": "Creative Solutions Ltd.",
        "postedOn": "2025-10-14T14:30:00.000Z",
        "totalApplications": 8,
        "postedBy": {
          "id": 3,
          "name": "Admin User",
          "email": "admin@creativesolutions.com"
        }
      }
    ]
  }
}
```

**Features:**
- Jobs sorted by newest first
- Includes poster information
- Shows application count
- Available to both Admin and Applicant users

**Error Responses:**
- `401` - Unauthorized (no token)
- `403` - Forbidden (invalid token)
- `500` - Server error

---

#### 5. Apply to Job

**Endpoint:** `GET /jobs/apply?job_id={job_id}`  
**Access:** Authenticated (Applicant only)  
**Description:** Submit application to a specific job

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Query Parameters:**
- `job_id` (required): Integer - ID of the job to apply for

**Example URLs:**
```
GET /jobs/apply?job_id=1
GET /jobs/apply?job_id=5
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Applied to job successfully",
  "data": {
    "application": {
      "id": 42,
      "userId": 5,
      "jobId": 1,
      "status": "Pending",
      "createdAt": "2025-10-15T14:25:00.000Z"
    }
  }
}
```

**Features:**
- Prevents duplicate applications
- Automatically updates job's application count
- Records application timestamp
- Sets default status as "Pending"

**Error Responses:**
- `400` - Invalid job ID
- `400` - Already applied to this job
- `401` - Unauthorized (no token)
- `403` - Forbidden (Admin users cannot apply)
- `404` - Job not found
- `500` - Server error

**Usage Example:**
```bash
curl -X GET "http://localhost:5000/jobs/apply?job_id=1" \
  -H "Authorization: Bearer <your_token>"
```

---

### 👨‍💼 Admin Endpoints

All admin endpoints require authentication with Admin user type.

#### 6. Create Job Opening

**Endpoint:** `POST /admin/job`  
**Access:** Authenticated (Admin only)  
**Description:** Create a new job posting

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Senior Backend Developer",
  "description": "We are seeking an experienced backend developer with expertise in Node.js, PostgreSQL, and microservices architecture. The ideal candidate will have 5+ years of experience and strong problem-solving skills.",
  "companyName": "Tech Innovations Inc."
}
```

**Validation Rules:**
- `title`: Required, string
- `description`: Required, string
- `companyName`: Required, string

**Success Response (200):**
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "job": {
      "id": 3,
      "title": "Senior Backend Developer",
      "description": "We are seeking an experienced backend developer...",
      "companyName": "Tech Innovations Inc.",
      "postedOn": "2025-10-15T15:00:00.000Z",
      "totalApplications": 0,
      "postedById": 2
    }
  }
}
```

**Error Responses:**
- `400` - Missing required fields
- `401` - Unauthorized (no token)
- `403` - Forbidden (not Admin user)
- `500` - Server error

---

#### 7. Get Job Details with Applicants

**Endpoint:** `GET /admin/job/:job_id`  
**Access:** Authenticated (Admin only)  
**Description:** View job details and list of all applicants

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**URL Parameters:**
- `job_id`: Integer - ID of the job

**Example URLs:**
```
GET /admin/job/1
GET /admin/job/5
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Job details fetched successfully",
  "data": {
    "job": {
      "id": 1,
      "title": "Senior Backend Developer",
      "description": "We are seeking an experienced backend developer...",
      "companyName": "Tech Innovations Inc.",
      "postedOn": "2025-10-15T09:00:00.000Z",
      "totalApplications": 3,
      "postedBy": {
        "id": 2,
        "name": "HR Manager",
        "email": "hr@techinnovations.com"
      },
      "applications": [
        {
          "id": 15,
          "createdAt": "2025-10-15T12:30:00.000Z",
          "status": "Pending",
          "user": {
            "id": 5,
            "name": "John Doe",
            "email": "john.doe@example.com",
            "profileHeadline": "Full Stack Developer"
          }
        },
        {
          "id": 18,
          "createdAt": "2025-10-15T13:15:00.000Z",
          "status": "Pending",
          "user": {
            "id": 7,
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "profileHeadline": "Backend Specialist"
          }
        }
      ]
    }
  }
}
```

**Features:**
- Complete job information
- List of all applicants with basic info
- Application timestamps
- Poster details

**Error Responses:**
- `400` - Invalid job ID
- `401` - Unauthorized (no token)
- `403` - Forbidden (not Admin user)
- `404` - Job not found
- `500` - Server error

---

#### 8. Get All Applicants

**Endpoint:** `GET /admin/applicants`  
**Access:** Authenticated (Admin only)  
**Description:** Retrieve list of all registered users

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "All users fetched successfully",
  "data": {
    "applicants": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john.doe@example.com",
        "userType": "Applicant",
        "profileHeadline": "Full Stack Developer",
        "address": "123 Main St, San Francisco, CA",
        "createdAt": "2025-10-14T08:00:00.000Z"
      },
      {
        "id": 2,
        "name": "Jane Smith",
        "email": "jane.smith@example.com",
        "userType": "Applicant",
        "profileHeadline": "Backend Specialist",
        "address": "456 Oak Ave, New York, NY",
        "createdAt": "2025-10-14T10:30:00.000Z"
      }
    ]
  }
}
```

**Features:**
- Sorted by newest first
- Includes both Admin and Applicant users
- Basic profile information
- No password data included (security)

**Error Responses:**
- `401` - Unauthorized (no token)
- `403` - Forbidden (not Admin user)
- `500` - Server error

---

#### 9. Get Applicant Profile Details

**Endpoint:** `GET /admin/applicant/:applicant_id`  
**Access:** Authenticated (Admin only)  
**Description:** View detailed applicant profile with parsed resume data

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**URL Parameters:**
- `applicant_id`: Integer - ID of the applicant

**Example URLs:**
```
GET /admin/applicant/5
GET /admin/applicant/12
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Applicant data fetched successfully",
  "data": {
    "applicant": {
      "id": 5,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "userType": "Applicant",
      "profileHeadline": "Full Stack Developer with 5 years experience",
      "address": "123 Main Street, San Francisco, CA 94102",
      "createdAt": "2025-10-14T08:00:00.000Z",
      "profile": {
        "id": 3,
        "userId": 5,
        "resumeFileAddr": "https://cloud-storage.com/resumes/resume.pdf",
        "skills": "JavaScript, React, Node.js, PostgreSQL, AWS, Docker, Kubernetes",
        "education": "MIT - Computer Science (BS), Stanford - MBA",
        "experience": "Google - Senior Software Engineer (2020-2023), Microsoft - Software Developer (2018-2020)",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "phone": "+1-555-0123"
      }
    }
  }
}
```

**Note:** If applicant hasn't uploaded a resume, the `profile` field will be `null`.

**Features:**
- Complete user information
- Parsed resume data
- Skills, education, and experience details
- Contact information from resume
- Resume file URL

**Error Responses:**
- `400` - Invalid applicant ID
- `401` - Unauthorized (no token)
- `403` - Forbidden (not Admin user)
- `404` - Applicant not found
- `500` - Server error

---

## 🗄 Database Schema

## API Endpoints

### Authentication

#### POST /signup
Create a new user profile.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "userType": "Applicant",
  "profileHeadline": "Full Stack Developer",
  "address": "123 Main St, City"
}
```

#### POST /login
Authenticate user and return JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Resume Management

#### POST /uploadResume
Upload resume file (PDF or DOCX). **Applicant only**.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `resume`: File (PDF or DOCX)

### Job Management

#### GET /jobs
Fetch all job openings. **All authenticated users**.

**Headers:**
```
Authorization: Bearer <token>
```

#### GET /jobs/apply?job_id={job_id}
Apply to a specific job. **Applicant only**.

**Headers:**
```
Authorization: Bearer <token>
```

### Admin Routes

#### POST /admin/job
Create a new job opening. **Admin only**.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Senior Backend Developer",
  "description": "Looking for an experienced backend developer...",
  "companyName": "Tech Corp"
}
```

#### GET /admin/job/{job_id}
Get job details with list of applicants. **Admin only**.

**Headers:**
```
Authorization: Bearer <token>
```

#### GET /admin/applicants
Get list of all users in the system. **Admin only**.

**Headers:**
```
Authorization: Bearer <token>
```

#### GET /admin/applicant/{applicant_id}
Get detailed profile and extracted resume data of an applicant. **Admin only**.

**Headers:**
```
Authorization: Bearer <token>
```

### Database Entity-Relationship Diagram

```
┌─────────────────────┐
│       User          │
├─────────────────────┤
│ id (PK)             │───┐
│ name                │   │
│ email (UNIQUE)      │   │ 1:1
│ password (HASHED)   │   │
│ userType            │   ▼
│ profileHeadline     │ ┌──────────────────┐
│ address             │ │    Profile       │
│ createdAt           │ ├──────────────────┤
└─────────────────────┘ │ id (PK)          │
          │             │ userId (FK)      │
          │ 1:N         │ resumeFileAddr   │
          │             │ skills           │
          ├─────────────┤ education        │
          │             │ experience       │
          │             │ name             │
          │             │ email            │
          │             │ phone            │
          │             └──────────────────┘
          │
          ▼
┌─────────────────────┐
│    Application      │
├─────────────────────┤
│ id (PK)             │
│ userId (FK)         │
│ jobId (FK)          │
│ status              │
│ createdAt           │
└─────────────────────┘
          │
          │ N:1
          │
          ▼
┌─────────────────────┐
│        Job          │
├─────────────────────┤
│ id (PK)             │
│ title               │
│ description         │
│ companyName         │
│ postedOn            │
│ totalApplications   │
│ postedById (FK)     │───┐
└─────────────────────┘   │ N:1
                          │
                          └──▶ User
```

### Detailed Schema

#### **User Table**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | Integer | PRIMARY KEY, AUTO INCREMENT | Unique user identifier |
| `name` | String | NOT NULL | Full name of the user |
| `email` | String | NOT NULL, UNIQUE | Email address (used for login) |
| `password` | String | NOT NULL | Bcrypt hashed password |
| `userType` | String | NOT NULL, DEFAULT 'Applicant' | Role: 'Admin' or 'Applicant' |
| `profileHeadline` | String | NULLABLE | Professional headline/tagline |
| `address` | String | NULLABLE | Physical address |
| `createdAt` | DateTime | DEFAULT NOW() | Account creation timestamp |

**Relationships:**
- One-to-One with `Profile` (optional)
- One-to-Many with `Job` (as poster)
- One-to-Many with `Application` (as applicant)

---

#### **Profile Table**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | Integer | PRIMARY KEY, AUTO INCREMENT | Unique profile identifier |
### Comprehensive Security Measures

#### 1. **Authentication & Authorization**
- **JWT Tokens**: Industry-standard JSON Web Tokens for stateless authentication
- **Token Expiration**: 24-hour expiration to limit token lifetime
- **Bcrypt Hashing**: Password hashing with 10 salt rounds
- **Role-Based Access Control (RBAC)**: Separate permissions for Admin and Applicant roles

#### 2. **Password Security**
```javascript
// Passwords are hashed before storage
- Algorithm: bcrypt
- Salt Rounds: 10
- One-way hashing (cannot be reversed)
- Unique salt per password
```

#### 3. **API Security**
- **CORS Enabled**: Cross-Origin Resource Sharing configured
- **Input Validation**: All inputs validated before processing
- **SQL Injection Protection**: Prisma ORM prevents SQL injection
- **XSS Protection**: JSON response format prevents script injection

#### 4. **File Upload Security**
- **Type Validation**: Only PDF and DOCX files allowed
- **MIME Type Checking**: Server-side validation of file types
- **Unique Filenames**: Timestamp-based naming prevents overwrites
- **Separate Storage**: Files stored in dedicated uploads directory

#### 5. **Data Privacy**
- **Password Exclusion**: Passwords never returned in API responses
- **Sensitive Data Protection**: Resume data only accessible to Admins
- **User Isolation**: Users can only access their own data

#### 6. **Environment Variables**
- Sensitive credentials stored in `.env` file
- Never committed to version control
- Easy to rotate and update

---

## 📁 Project Structure
- `totalApplications` auto-increments when users apply

---

#### **Application Table**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | Integer | PRIMARY KEY, AUTO INCREMENT | Unique application identifier |
| `userId` | Integer | FOREIGN KEY | Reference to User (applicant) |
| `jobId` | Integer | FOREIGN KEY | Reference to Job |
| `status` | String | DEFAULT 'Pending' | Application status |
| `createdAt` | DateTime | DEFAULT NOW() | Application submission time |

**Unique Constraint:** `(userId, jobId)` - Prevents duplicate applications

**Relationships:**
- Many-to-One with `User` (CASCADE DELETE)
- Many-to-One with `Job` (CASCADE DELETE)

**Status Values:**
- `Pending` - Initial state
- `Reviewed` - Admin has viewed
- `Accepted` - Candidate selected
- `Rejected` - Candidate not selected

**Notes:**
- Unique constraint ensures one application per user per job
```
recruitment-backend/
│
├── 📁 prisma/                      # Database configuration
│   ├── migrations/                 # Database migration history
│   └── schema.prisma              # Database schema definition
│
├── 📁 src/                         # Source code directory
│   │
│   ├── 📁 config/                  # Configuration files
│   │   ├── cloud.js               # Cloud storage configuration
│   │   └── db.js                  # Database connection (Prisma Client)
│   │
│   ├── 📁 controllers/             # Business logic layer
│   │   ├── applicantController.js # Applicant management operations
│   │   ├── authController.js      # Authentication logic (signup/login)
│   │   ├── jobController.js       # Job operations (CRUD)
│   │   └── resumeController.js    # Resume upload and parsing
│   │
│   ├── 📁 middlewares/             # Express middleware functions
│   │   ├── authmiddleware.js      # JWT verification & role checking
│   │   ├── errorhandler.js        # Global error handler
│   │   └── uploadmiddleware.js    # File upload configuration (Multer)
│   │
│   ├── 📁 routes/                  # API route definitions
│   │   ├── adminroutes.js         # Admin-only endpoints
│   │   ├── applicantroutes.js     # Applicant-specific routes
│   │   ├── authroutes.js          # Authentication routes
│   │   ├── jobroutes.js           # Job-related endpoints
│   │   └── resumeroutes.js        # Resume upload route
│   │
│   ├── 📁 utils/                   # Utility functions
│   │   ├── apiclient.js           # Resume Parser API client
│   │   ├── constant.js            # Application constants
│   │   ├── hash.js                # Password hashing utilities
│   │   ├── jwt.js                 # JWT token generation/verification
│   │   └── response.js            # Standardized API responses
│   │
│   ├── app.js                      # Express app configuration
│   └── server.js                   # Server entry point
│
├── 📁 uploads/                     # Uploaded resume files (git-ignored)
│
├── 📁 node_modules/                # Dependencies (git-ignored)
│
├── .env                            # Environment variables (git-ignored)
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── package.json                    # Project dependencies and scripts
├── package-lock.json               # Dependency lock file
├── README.md                       # This file
├── ASSIGNMENT_CHECKLIST.md         # Requirements verification
└── COMMENTS_ADDED_SUMMARY.md       # Documentation summary
```

### Directory Descriptions

| Directory | Purpose |
|-----------|---------|
| **`prisma/`** | Database schema and migrations managed by Prisma ORM |
| **`src/config/`** | Application configuration (database, cloud storage) |
| **`src/controllers/`** | Business logic and request handlers |
| **`src/middlewares/`** | Express middleware (auth, file upload, errors) |
| **`src/routes/`** | API endpoint definitions and routing |
| **`src/utils/`** | Reusable utility functions and helpers |
| **`uploads/`** | Temporary storage for uploaded resume files |

---

## 🛠 Development Guide

### Running the Development Server

```bash
# Start with auto-reload (recommended for development)
npm run dev

# Or start normally
npm start
```

The server will start on `http://localhost:5000` (or the PORT specified in `.env`).

### Available Scripts

```json
{
  "start": "node src/server.js",           // Production mode
  "dev": "nodemon src/server.js",          // Development mode (auto-reload)
  "test": "echo \"No tests specified\""    // Placeholder for tests
}
```

### Development Workflow

1. **Make Changes**: Edit source files in `src/` directory
2. **Auto-Reload**: Nodemon automatically restarts server on file changes
3. **Test Endpoints**: Use Postman, cURL, or REST client
4. **Check Logs**: Monitor console for errors and logs
5. **Update Database**: Run `npx prisma migrate dev` after schema changes

### Database Management

```bash
# View database in browser
npx prisma studio

# Create new migration
npx prisma migrate dev --name <migration-name>

# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Generate Prisma Client (after schema changes)
npx prisma generate

# View migration status
npx prisma migrate status
```

### Debugging

Enable detailed logging by setting environment variable:

```env
NODE_ENV=development
DEBUG=*
```

View Prisma query logs:

```env
# Add to .env file
DATABASE_URL="postgresql://...?connection_limit=5&pool_timeout=20"
```

---

## 🧪 Testing

### Manual Testing with cURL

#### Test Authentication
```bash
# Register new user
curl -X POST http://localhost:5000/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","userType":"Applicant"}'

# Login
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

#### Test Protected Endpoints
```bash
# Get all jobs (replace <TOKEN> with your JWT)
curl -X GET http://localhost:5000/jobs \
  -H "Authorization: Bearer <TOKEN>"

# Upload resume
curl -X POST http://localhost:5000/uploadResume \
  -H "Authorization: Bearer <TOKEN>" \
  -F "resume=@/path/to/resume.pdf"
```

### Testing with Postman

1. **Import Environment**: Create environment with `BASE_URL` and `TOKEN` variables
2. **Create Collection**: Organize requests by feature
3. **Set Authorization**: Use Bearer Token type with `{{TOKEN}}` variable
4. **Test Workflows**: 
   - Signup → Login → Get Token → Use Protected Endpoints

### Recommended Test Cases

- ✅ User registration with valid/invalid data
- ✅ Login with correct/incorrect credentials
- ✅ Access protected routes without token
- ✅ Upload valid/invalid file types
- ✅ Admin-only endpoint access by applicant
- ✅ Duplicate job application prevention
- ✅ Invalid job ID handling

---

## 🚀 Deployment

### Prerequisites for Production

- [ ] PostgreSQL database (Cloud: AWS RDS, Azure Database, etc.)
- [ ] Node.js hosting (Heroku, AWS EC2, Azure App Service, etc.)
- [ ] Environment variables configured
- [ ] Cloud storage for resume files (AWS S3, Cloudinary, etc.)

### Deployment Checklist

1. **Environment Configuration**
   ```env
   NODE_ENV=production
   DATABASE_URL=<production_database_url>
   JWT_SECRET=<strong_random_secret>
   PARSER_API_KEY=<api_key>
   PORT=<port_number>
   ```

2. **Security Hardening**
   - [ ] Use HTTPS/TLS encryption
   - [ ] Configure CORS with specific origins
   - [ ] Add rate limiting
   - [ ] Implement request size limits
   - [ ] Enable helmet.js for security headers
   - [ ] Set up monitoring and logging

3. **Database Migration**
   ```bash
   npx prisma migrate deploy
   ```

4. **Build & Start**
   ```bash
   npm install --production
   npm start
   ```

### Deployment Platforms

#### Heroku Deployment
```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set PARSER_API_KEY=your_key

# Deploy
git push heroku main

# Run migrations
heroku run npx prisma migrate deploy
```

#### AWS EC2 Deployment
1. Launch EC2 instance (Ubuntu recommended)
2. Install Node.js and PostgreSQL
3. Clone repository
4. Configure environment variables
5. Set up PM2 for process management
6. Configure nginx as reverse proxy

#### Docker Deployment
```dockerfile
FROM node:14
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Production Best Practices

- Use environment variables for all sensitive data
- Implement logging service (Winston, Sentry)
- Set up automated backups for database
- Configure monitoring (New Relic, Datadog)
- Use CDN for static file delivery
- Implement caching strategy (Redis)
- Set up CI/CD pipeline
- Regular security audits

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### How to Contribute

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/recruitment-backend.git
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make Changes**
   - Write clean, documented code
   - Follow existing code style
   - Add comments for complex logic

4. **Commit Changes**
   ```bash
   git commit -m "Add amazing feature"
   ```

5. **Push to Branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open Pull Request**
   - Describe your changes
   - Reference any related issues
   - Wait for review

### Code Style Guidelines

- Use ES6+ features
- Follow camelCase naming convention
- Add JSDoc comments for functions
- Keep functions small and focused
- Use meaningful variable names
- Handle errors appropriately

### Commit Message Format

```
type(scope): subject

body

footer
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

---

## 📝 API Response Examples

### Success Response Format
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data object
  }
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes Used

| Code | Meaning | Usage |
|------|---------|-------|
| `200` | OK | Successful request |
| `400` | Bad Request | Invalid input data |
| `401` | Unauthorized | Authentication required |
| `403` | Forbidden | Insufficient permissions |
| `404` | Not Found | Resource doesn't exist |
| `500` | Internal Server Error | Server-side error |

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
Error: Can't reach database server at `localhost`:`5432`
```
**Solution:**
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env` file
- Verify database credentials
- Check firewall settings

#### 2. JWT Token Invalid
```
{"success": false, "message": "Invalid token"}
```
**Solution:**
- Token may be expired (24-hour limit)
- Login again to get new token
- Ensure JWT_SECRET matches server configuration
- Check Authorization header format: `Bearer <token>`

#### 3. File Upload Error
```
{"success": false, "message": "Invalid file type"}
```
**Solution:**
- Only PDF and DOCX files allowed
- Check file MIME type
- Ensure file field name is "resume"
- Verify Content-Type is multipart/form-data

#### 4. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Find process using port 5000
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000

# Kill the process or change PORT in .env
```

#### 5. Prisma Client Not Generated
```
Error: Cannot find module '@prisma/client'
```
**Solution:**
```bash
npx prisma generate
```

---

## 📚 Additional Resources

### Documentation
- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/) - JWT Debugger

### Related Technologies
- [Multer Documentation](https://github.com/expressjs/multer)
- [Bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)
- [APILayer Resume Parser](https://apilayer.com/marketplace/resume_parser-api)

### Learning Resources
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [REST API Design](https://restfulapi.net/)
- [PostgreSQL Tutorial](https://www.postgresqltutorial.com/)

---

## 📄 License

This project is licensed under the **ISC License**.

```
ISC License

Copyright (c) 2025 [Your Name]

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

---

## 👥 Authors & Contributors

**Lead Developer:** [Your Name]  
**Email:** your.email@example.com  
**GitHub:** [@yourusername](https://github.com/yourusername)

### Contributors
- Add your name here after contributing!

---

## 📞 Support & Contact

### Get Help
- **Issues**: [GitHub Issues](https://github.com/yourusername/recruitment-backend/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/recruitment-backend/discussions)
- **Email**: support@yourapp.com

### Stay Updated
- ⭐ Star this repository
- 👁 Watch for updates
- 🔔 Enable notifications

---

## 🙏 Acknowledgments

- [APILayer](https://apilayer.com/) for Resume Parser API
- [Prisma](https://www.prisma.io/) for excellent ORM
- [Express.js](https://expressjs.com/) community
- All contributors and supporters

---

<div align="center">

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

**Made with ❤️ using Node.js and Express**

**Star ⭐ this repository if you found it helpful!**

</div> ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Error Handling

The API uses consistent error response format:

```json
{
  "success": false,
  "message": "Error message"
}
```

Success responses:

```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control
- File type validation for uploads
- Protected routes with middleware

## Resume Parsing

The system uses APILayer Resume Parser API to extract information from uploaded resumes:
- Skills
- Education history
- Work experience
- Contact information (name, email, phone)

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

## License

ISC

## Author

[Your Name]
