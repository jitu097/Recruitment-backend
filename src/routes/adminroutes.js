/**
 * Admin Routes
 * ============
 * 
 * Purpose: Handle all admin-specific operations
 * 
 * Admin Capabilities:
 * 1. Create job openings
 * 2. View job details with list of applicants
 * 3. View all users in the system
 * 4. View detailed applicant profiles with resume data
 * 
 * Security:
 * - ALL routes in this file require Admin authentication
 * - Applied globally using router.use() before route definitions
 * - Two-layer protection: verifyAuth + adminOnly
 * 
 * Access Flow:
 * Request → verifyAuth (check token) → adminOnly (check role) → Controller → Response
 * 
 * If either middleware fails:
 * - verifyAuth fails: 401 Unauthorized or 403 Forbidden
 * - adminOnly fails: 403 Access Denied (Admin only)
 */

import express from "express";
import { verifyAuth, adminOnly } from "../middlewares/authmiddleware.js";
import { createJob, getJobById } from "../controllers/jobController.js";
import { getAllApplicants, getApplicantById } from "../controllers/applicantController.js";

/**
 * Create Express Router for Admin Operations
 */
const router = express.Router();

/**
 * Global Middleware for ALL Admin Routes
 * =======================================
 * 
 * Why use router.use() here?
 * - Applies middleware to ALL routes defined after this
 * - Cleaner than adding to each route individually
 * - Ensures no admin route is accidentally left unprotected
 * - DRY principle (Don't Repeat Yourself)
 * 
 * Execution Order:
 * 1. Request arrives at any /admin/* route
 * 2. router.use(verifyAuth) executes first
 * 3. Then router.use(adminOnly) executes
 * 4. Finally, specific route handler executes
 * 
 * Example flow for POST /admin/job:
 * Client Request → verifyAuth → adminOnly → createJob → Database → Response
 * 
 * Without these middleware:
 * - Anyone could create jobs
 * - Anyone could view all applicants
 * - Anyone could access sensitive data
 */

/**
 * Middleware 1: Verify Authentication
 * 
 * Checks if user has valid JWT token
 * - Extracts token from Authorization header
 * - Verifies token signature and expiration
 * - Attaches user data to req.user
 * - If fails: Returns 401 or 403 error
 */
router.use(verifyAuth);

/**
 * Middleware 2: Admin Only Access
 * 
 * Checks if authenticated user is Admin
 * - Reads req.user.userType (set by verifyAuth)
 * - Compares with "Admin"
 * - If not Admin: Returns 403 Access Denied
 * - If Admin: Proceeds to route handler
 */
router.use(adminOnly);

/**
 * Create Job Route
 * ================
 * 
 * Endpoint: POST /admin/job
 * Purpose: Create a new job opening in the system
 * Access: Admin only
 * 
 * Request Body (JSON):
 * {
 *   "title": "Senior Backend Developer",
 *   "description": "Looking for experienced backend developer with 5+ years...",
 *   "companyName": "Tech Corp"
 * }
 * 
 * Example cURL:
 * curl --location --request POST 'http://localhost:5000/admin/job' \
 *   --header 'Authorization: Bearer <admin_token>' \
 *   --header 'Content-Type: application/json' \
 *   --data-raw '{
 *     "title": "Senior Backend Developer",
 *     "description": "Looking for experienced backend developer...",
 *     "companyName": "Tech Corp"
 *   }'
 * 
 * How it works:
 * 1. Admin sends POST request with job details
 * 2. verifyAuth validates token
 * 3. adminOnly checks user is Admin
 * 4. createJob controller validates and creates job
 * 5. Job linked to admin's user ID (postedById)
 * 6. Success response returned
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Job created successfully",
 *   "data": {
 *     "job": {
 *       "id": 5,
 *       "title": "Senior Backend Developer",
 *       "description": "Looking for...",
 *       "companyName": "Tech Corp",
 *       "postedOn": "2025-10-15T14:30:00Z",
 *       "totalApplications": 0,
 *       "postedById": 2
 *     }
 *   }
 * }
 * 
 * Error Responses:
 * - 400: Missing required fields
 * - 401/403: Authentication/Authorization failed
 * - 500: Server error
 */
router.post("/job", createJob);

/**
 * Get Job by ID Route
 * ===================
 * 
 * Endpoint: GET /admin/job/:job_id
 * Purpose: Fetch detailed job information with list of applicants
 * Access: Admin only
 * 
 * URL Parameters:
 * - job_id: Integer ID of the job
 * 
 * Example URLs:
 * - GET http://localhost:5000/admin/job/1
 * - GET http://localhost:5000/admin/job/5
 * 
 * Example cURL:
 * curl --location --request GET 'http://localhost:5000/admin/job/1' \
 *   --header 'Authorization: Bearer <admin_token>'
 * 
 * How it works:
 * 1. Admin requests specific job by ID
 * 2. Authentication and authorization checked
 * 3. getJobById controller fetches job with related data
 * 4. Returns job details + list of applicants who applied
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Job details fetched successfully",
 *   "data": {
 *     "job": {
 *       "id": 1,
 *       "title": "Senior Backend Developer",
 *       "description": "Looking for...",
 *       "companyName": "Tech Corp",
 *       "postedOn": "2025-10-15T10:30:00Z",
 *       "totalApplications": 3,
 *       "postedBy": {
 *         "id": 2,
 *         "name": "Admin User",
 *         "email": "admin@example.com"
 *       },
 *       "applications": [
 *         {
 *           "id": 10,
 *           "createdAt": "2025-10-15T12:00:00Z",
 *           "user": {
 *             "id": 5,
 *             "name": "John Doe",
 *             "email": "john@example.com",
 *             "profileHeadline": "Full Stack Developer"
 *           }
 *         },
 *         ...more applicants
 *       ]
 *     }
 *   }
 * }
 * 
 * Why admin-only?
 * - Shows who applied (privacy concern)
 * - Applicants shouldn't see other applicants
 * - Admin needs this for recruitment management
 * 
 * Use Cases:
 * - Review applicants for a specific job
 * - Track application progress
 * - Contact applicants
 * - Make hiring decisions
 */
router.get("/job/:job_id", getJobById);

/**
 * Get All Applicants Route
 * =========================
 * 
 * Endpoint: GET /admin/applicants
 * Purpose: Fetch list of all users in the system
 * Access: Admin only
 * 
 * Example cURL:
 * curl --location --request GET 'http://localhost:5000/admin/applicants' \
 *   --header 'Authorization: Bearer <admin_token>'
 * 
 * How it works:
 * 1. Admin requests list of all users
 * 2. Authentication and authorization checked
 * 3. getAllApplicants controller fetches all users
 * 4. Returns user list sorted by newest first
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "All users fetched successfully",
 *   "data": {
 *     "applicants": [
 *       {
 *         "id": 1,
 *         "name": "John Doe",
 *         "email": "john@example.com",
 *         "userType": "Applicant",
 *         "profileHeadline": "Full Stack Developer",
 *         "address": "123 Main St, City",
 *         "createdAt": "2025-10-14T08:00:00Z"
 *       },
 *       {
 *         "id": 2,
 *         "name": "Jane Smith",
 *         "email": "jane@example.com",
 *         "userType": "Applicant",
 *         ...
 *       },
 *       ...more users
 *     ]
 *   }
 * }
 * 
 * Note: Response includes both Admin and Applicant users
 * - Shows all registered users in system
 * - Passwords are NOT included (security)
 * - Basic profile information only
 * 
 * Use Cases:
 * - User management dashboard
 * - View all registered candidates
 * - Search for specific users
 * - Analytics on user registrations
 */
router.get("/applicants", getAllApplicants);

/**
 * Get Applicant by ID Route
 * ==========================
 * 
 * Endpoint: GET /admin/applicant/:applicant_id
 * Purpose: Fetch detailed applicant profile with parsed resume data
 * Access: Admin only
 * 
 * URL Parameters:
 * - applicant_id: Integer ID of the applicant/user
 * 
 * Example URLs:
 * - GET http://localhost:5000/admin/applicant/1
 * - GET http://localhost:5000/admin/applicant/5
 * 
 * Example cURL:
 * curl --location --request GET 'http://localhost:5000/admin/applicant/5' \
 *   --header 'Authorization: Bearer <admin_token>'
 * 
 * How it works:
 * 1. Admin requests specific applicant by ID
 * 2. Authentication and authorization checked
 * 3. getApplicantById controller fetches user + profile
 * 4. Returns complete applicant data including resume info
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Applicant data fetched successfully",
 *   "data": {
 *     "applicant": {
 *       "id": 5,
 *       "name": "John Doe",
 *       "email": "john@example.com",
 *       "userType": "Applicant",
 *       "profileHeadline": "Full Stack Developer",
 *       "address": "123 Main St, City",
 *       "createdAt": "2025-10-14T08:00:00Z",
 *       "profile": {
 *         "id": 3,
 *         "userId": 5,
 *         "resumeFileAddr": "https://cloud.com/resume.pdf",
 *         "skills": "JavaScript, React, Node.js, MongoDB",
 *         "education": "MIT, Harvard University",
 *         "experience": "Google - Senior Dev, Microsoft - Dev",
 *         "name": "John Doe",
 *         "email": "john@example.com",
 *         "phone": "+1-555-0123"
 *       }
 *     }
 *   }
 * }
 * 
 * Profile Data Explained:
 * - resumeFileAddr: URL to uploaded resume file
 * - skills: Comma-separated list extracted from resume
 * - education: Schools/universities from resume
 * - experience: Companies/positions from resume
 * - name, email, phone: Contact info from resume
 * 
 * Why admin-only?
 * - Contains sensitive personal information
 * - Resume data extracted from uploads
 * - Used for candidate evaluation
 * - Privacy protection for applicants
 * 
 * Use Cases:
 * - Review candidate qualifications
 * - Evaluate skills and experience
 * - Contact candidates for interviews
 * - Compare candidates for job positions
 * - Download/view resume file
 * 
 * Note: If applicant hasn't uploaded resume:
 * - profile field will be null
 * - Indicates user registered but didn't upload resume yet
 */
router.get("/applicant/:applicant_id", getApplicantById);

/**
 * Export Router
 * 
 * Imported in app.js:
 * import adminRoutes from './routes/adminroutes.js'
 * app.use('/admin', adminRoutes)
 * 
 * Resulting endpoints:
 * - POST http://localhost:5000/admin/job
 * - GET http://localhost:5000/admin/job/:job_id
 * - GET http://localhost:5000/admin/applicants
 * - GET http://localhost:5000/admin/applicant/:applicant_id
 * 
 * Path Composition:
 * - Base path in app.js: '/admin'
 * - Route paths in router: '/job', '/applicants', etc.
 * - Final paths: '/admin' + '/job' = '/admin/job'
 * 
 * All these routes are protected by:
 * 1. verifyAuth: Ensures valid JWT token
 * 2. adminOnly: Ensures user is Admin type
 * 
 * Security Summary:
 * - Non-authenticated users: 401 Unauthorized
 * - Applicant users: 403 Access Denied
 * - Admin users: Full access to all routes
 */
export default router;
