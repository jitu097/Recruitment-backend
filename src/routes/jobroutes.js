/**
 * Job Routes
 * ===========
 * 
 * Purpose: Handle job-related operations for all authenticated users
 * 
 * Routes for viewing and applying to jobs:
 * - View all job openings (any authenticated user)
 * - Apply to a specific job (Applicant users only)
 * 
 * These are NOT admin routes:
 * - Creating jobs is done via admin routes
 * - These are for job seekers (applicants)
 * 
 * Access Levels:
 * 1. GET /jobs - All authenticated users (Admin + Applicant)
 * 2. GET /jobs/apply - Applicant users only
 */

import express from "express";
import { verifyAuth, applicantOnly } from "../middlewares/authmiddleware.js";
import { getAllJobs, applyToJob } from "../controllers/jobController.js";

/**
 * Create Express Router for Job Operations
 */
const router = express.Router();

/**
 * Get All Jobs Route
 * ==================
 * 
 * Endpoint: GET /jobs
 * Purpose: Fetch list of all available job openings
 * Access: All authenticated users (Admin and Applicant)
 * 
 * Why both Admin and Applicant?
 * - Applicants need to see jobs to apply
 * - Admins need to see all jobs for management
 * - No sensitive data exposed (public job listings)
 * 
 * Middleware Chain:
 * 1. verifyAuth: Ensure user has valid JWT token
 * 2. getAllJobs: Fetch and return jobs from database
 * 
 * Request Format:
 * - Method: GET
 * - Headers: { "Authorization": "Bearer <token>" }
 * - Body: None (GET request)
 * 
 * Example cURL:
 * curl --location --request GET 'http://localhost:5000/jobs' \
 *   --header 'Authorization: Bearer <your_token>'
 * 
 * How it works:
 * 1. Client sends GET request with Authorization header
 * 2. verifyAuth checks token validity
 * 3. If valid, getAllJobs controller is called
 * 4. Controller fetches all jobs from database
 * 5. Jobs sorted by newest first (postedOn DESC)
 * 6. Response sent with job array
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Jobs fetched successfully",
 *   "data": {
 *     "jobs": [
 *       {
 *         "id": 1,
 *         "title": "Senior Backend Developer",
 *         "description": "Looking for experienced backend developer...",
 *         "companyName": "Tech Corp",
 *         "postedOn": "2025-10-15T10:30:00Z",
 *         "totalApplications": 5,
 *         "postedBy": {
 *           "id": 2,
 *           "name": "Admin User",
 *           "email": "admin@techcorp.com"
 *         }
 *       },
 *       {
 *         "id": 2,
 *         "title": "Frontend Developer",
 *         ...
 *       }
 *     ]
 *   }
 * }
 * 
 * Error Responses:
 * - 401: Unauthorized (no token)
 * - 403: Forbidden (invalid/expired token)
 * - 500: Server error
 * 
 * Use Cases:
 * - Applicant: Browse jobs to decide where to apply
 * - Admin: View all posted jobs for management
 * - Homepage: Display job listings
 * - Search/Filter: Base data for job search features
 * 
 * Data Included:
 * - Job details (title, description, company)
 * - Posting information (date, who posted)
 * - Application stats (total applications count)
 * - Does NOT include: List of who applied (that's admin-only)
 */
router.get("/", verifyAuth, getAllJobs);

/**
 * Apply to Job Route
 * ==================
 * 
 * Endpoint: GET /jobs/apply?job_id={job_id}
 * Purpose: Submit application to a specific job opening
 * Access: Applicant users only
 * 
 * Why GET instead of POST?
 * - Assignment specification uses GET
 * - Typically would be POST (creating a resource)
 * - Query parameter holds job_id
 * 
 * Middleware Chain:
 * 1. verifyAuth: Ensure user has valid JWT token
 * 2. applicantOnly: Ensure user is Applicant (not Admin)
 * 3. applyToJob: Create application record in database
 * 
 * Request Format:
 * - Method: GET
 * - Headers: { "Authorization": "Bearer <token>" }
 * - Query Parameter: job_id (integer)
 * - Body: None
 * 
 * Example URLs:
 * - http://localhost:5000/jobs/apply?job_id=1
 * - http://localhost:5000/jobs/apply?job_id=5
 * 
 * Example cURL:
 * curl --location --request GET 'http://localhost:5000/jobs/apply?job_id=1' \
 *   --header 'Authorization: Bearer <your_token>'
 * 
 * How it works:
 * 1. Client sends GET request with job_id parameter
 * 2. verifyAuth validates JWT token
 * 3. applicantOnly checks user type is "Applicant"
 * 4. applyToJob controller is called
 * 5. Controller checks if job exists
 * 6. Controller checks if user already applied (prevents duplicates)
 * 7. If not applied, creates Application record
 * 8. Increments job's totalApplications counter
 * 9. Returns success response
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Applied to job successfully",
 *   "data": {
 *     "application": {
 *       "id": 15,
 *       "userId": 5,
 *       "jobId": 1,
 *       "status": "Pending",
 *       "createdAt": "2025-10-15T14:20:00Z"
 *     }
 *   }
 * }
 * 
 * Error Responses:
 * - 400: Invalid job ID (not a number)
 * - 400: Already applied to this job
 * - 401: Unauthorized (no token)
 * - 403: Forbidden (Admin user or invalid token)
 * - 404: Job not found
 * - 500: Server error
 * 
 * Business Logic:
 * - Each user can apply to a job only once
 * - Duplicate applications are prevented at database level (unique constraint)
 * - Application status defaults to "Pending"
 * - Job's totalApplications is automatically incremented
 * - Application is linked to both User and Job (foreign keys)
 * 
 * Why Applicant Only?
 * - Admin users post jobs, they don't apply
 * - Separates job posters from job seekers
 * - Maintains logical business rules
 * - Admin can still view who applied via admin routes
 * 
 * Application Tracking:
 * - Created in Application table with userId + jobId
 * - Unique constraint ensures no duplicates
 * - Status field for future workflow (Pending → Reviewed → Accepted/Rejected)
 * - Timestamp records when user applied
 * 
 * Related Features:
 * - Admin can view applications via GET /admin/job/:job_id
 * - Applicant might view their applications (future feature)
 * - Email notifications could be added
 * - Application status updates could be added
 */
router.get("/apply", verifyAuth, applicantOnly, applyToJob);

/**
 * Export Router
 * 
 * Imported in app.js:
 * import jobRoutes from './routes/jobroutes.js'
 * app.use('/jobs', jobRoutes)
 * 
 * Resulting endpoints:
 * - GET http://localhost:5000/jobs (view all jobs)
 * - GET http://localhost:5000/jobs/apply?job_id=1 (apply to job)
 * 
 * Path Composition:
 * - Base path in app.js: '/jobs'
 * - Route path in router: '/' or '/apply'
 * - Final path: '/jobs' + '/' = '/jobs'
 * - Final path: '/jobs' + '/apply' = '/jobs/apply'
 */
export default router;
