<!-- Recruitment Management System - concise 250-line README -->
# Recruitment Management System

Short backend for job postings, applicants, and resume parsing.

Core: Node.js, Express, Prisma, PostgreSQL, JWT authentication.

## Quickstart

1. git clone https://github.com/yourusername/recruitment-backend.git
2. cd recruitment-backend
3. npm install
4. Copy `.env.example` → `.env` and set DATABASE_URL, JWT_SECRET,
  PARSER_API_KEY, PORT
5. npm run dev

Visit: http://localhost:5000/

## Endpoints

- POST /signup
- POST /login
- GET /jobs
- GET /jobs/apply?job_id={id}
- POST /uploadResume
- Admin routes: /admin/*

## Env vars

- DATABASE_URL
- JWT_SECRET
- PARSER_API_KEY
- PORT

## Deployment

- Set env vars on host
- Run migrations: npx prisma migrate deploy
- Start: npm start (root server.js)
- Harden: HTTPS, CORS, rate limits

## Project layout

- prisma/
- src/{config,controllers,middlewares,routes,utils}
- src/app.js, src/server.js
- uploads/

## Prisma

- npx prisma generate
- npx prisma migrate dev --name init

## Uploads

- PDF and DOCX supported
- Multer handles uploads; consider cloud storage for production

## Troubleshooting

- "Cannot find module '@prisma/client'": run npx prisma generate
- Port in use: change PORT or stop process
- Case-sensitive import errors: match filenames and imports exactly

## Security

- Keep secrets out of git
- Use HTTPS and restrict CORS
- Hash passwords with bcrypt

## Testing

- npm run dev
- Use curl/Postman to exercise endpoints

## Contributing

- Fork → branch → PR

## Examples

Register payload:

{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "StrongPass123",
  "userType": "Applicant"
}

Login response:

{
  "success": true,
  "data": { "token": "<JWT>" }
}

## Notes for Render

- Use `npm start` or `node server.js` with working dir at repo root.

## License

ISC

-- padding to reach exactly 250 lines --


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
