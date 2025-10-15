/**
 * Resume Upload Routes
 * ====================
 * 
 * Purpose: Handle resume file upload for applicants
 * 
 * This route is PROTECTED and RESTRICTED:
 * - Must be authenticated (have valid JWT token)
 * - Must be Applicant user type (not Admin)
 * 
 * Routes defined here:
 * 1. POST /uploadResume - Upload and parse resume file
 * 
 * Complete Flow:
 * Client uploads file → Multer validates and stores → Resume Parser extracts data → Database stores → Response
 * 
 * Security Layers:
 * 1. verifyAuth: Checks JWT token
 * 2. applicantOnly: Checks user type
 * 3. upload.single(): Validates file type and size
 * 4. uploadResume: Processes and stores data
 */

import express from "express";
import { upload } from "../middlewares/uploadmiddleware.js";
import { verifyAuth, applicantOnly } from "../middlewares/authmiddleware.js";
import { uploadResume } from "../controllers/resumeController.js";

/**
 * Create Express Router
 * 
 * Dedicated router for resume-related operations
 * - Currently only upload, but can be extended
 * - Future: GET /resume, DELETE /resume, etc.
 */
const router = express.Router();

/**
 * Upload Resume Route
 * ===================
 * 
 * Endpoint: POST /uploadResume
 * Purpose: Upload resume file, parse it, and store extracted data
 * Access: Authenticated Applicant users only
 * Content-Type: multipart/form-data
 * 
 * Middleware Chain (executed in order):
 * 1. verifyAuth: Verify JWT token and attach user to req.user
 * 2. applicantOnly: Ensure user is Applicant type
 * 3. upload.single("resume"): Handle file upload with validation
 * 4. uploadResume: Process file and store data
 * 
 * Request Format:
 * - Type: Multipart form data
 * - Field name: "resume" (MUST match .single() parameter)
 * - File types: PDF (.pdf) or DOCX (.docx) only
 * - Max size: Depends on Multer config (not set, so unlimited)
 * 
 * Example cURL:
 * curl --location --request POST 'http://localhost:5000/uploadResume' \
 *   --header 'Authorization: Bearer <your_token>' \
 *   --form 'resume=@"/path/to/resume.pdf"'
 * 
 * Example with Postman:
 * 1. Method: POST
 * 2. URL: http://localhost:5000/uploadResume
 * 3. Headers: Authorization: Bearer <token>
 * 4. Body: form-data
 *    Key: resume (Type: File)
 *    Value: Select your resume file
 * 
 * How it works step-by-step:
 * 
 * Step 1: verifyAuth Middleware
 * - Extracts JWT token from Authorization header
 * - Verifies token signature and expiration
 * - Decodes user info (id, userType, email)
 * - Attaches to req.user
 * - If fails: Returns 401 Unauthorized
 * 
 * Step 2: applicantOnly Middleware
 * - Checks req.user.userType === "Applicant"
 * - If Admin user: Returns 403 Forbidden
 * - If Applicant: Proceeds to next middleware
 * 
 * Step 3: upload.single("resume") Middleware
 * - Looks for file field named "resume" in form-data
 * - Validates file type (PDF or DOCX only)
 * - Generates unique filename (timestamp + original name)
 * - Saves file to uploads/ directory
 * - Attaches file info to req.file
 * - If validation fails: Returns 400 with error message
 * 
 * req.file object contains:
 * {
 *   fieldname: "resume",
 *   originalname: "John_Resume.pdf",
 *   filename: "1699876543210-John_Resume.pdf",
 *   path: "uploads/1699876543210-John_Resume.pdf",
 *   mimetype: "application/pdf",
 *   size: 245672
 * }
 * 
 * Step 4: uploadResume Controller
 * - Reads file from req.file.path
 * - Uploads to cloud storage (gets URL)
 * - Calls Resume Parser API
 * - Extracts skills, education, experience
 * - Creates/updates Profile in database
 * - Returns success response
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Resume uploaded and parsed successfully",
 *   "data": {
 *     "profile": {
 *       "id": 1,
 *       "userId": 5,
 *       "resumeFileAddr": "https://cloud.com/resume.pdf",
 *       "skills": "JavaScript, React, Node.js, MongoDB",
 *       "education": "MIT, Harvard University",
 *       "experience": "Google, Microsoft",
 *       "name": "John Doe",
 *       "email": "john@example.com",
 *       "phone": "+1-555-0123"
 *     }
 *   }
 * }
 * 
 * Error Responses:
 * - 401: Unauthorized (no token or invalid token)
 * - 403: Forbidden (Admin user trying to upload)
 * - 400: No file uploaded
 * - 400: Invalid file type (not PDF or DOCX)
 * - 500: Resume parsing failed
 * - 500: Database error
 * 
 * File Storage Flow:
 * 1. Upload: Client → Server (uploads/ folder)
 * 2. Parse: Server → Resume Parser API → Get data
 * 3. Store: Data → Database (Profile table)
 * 4. Cloud: File → Cloud storage (optional, currently mock)
 * 5. Cleanup: Delete local file (optional, not implemented)
 * 
 * Security Considerations:
 * - File type validation prevents malicious uploads
 * - Unique filenames prevent overwriting
 * - Authentication ensures only logged-in users upload
 * - Role check ensures only applicants upload resumes
 * - File size limits should be added in production
 * 
 * Possible Improvements:
 * - Add file size limit: upload.single() → limits: { fileSize: 5MB }
 * - Virus scanning before processing
 * - Delete old resumes when new one uploaded
 * - Store original filename for download
 * - Add progress bar for large files
 */
router.post("/", verifyAuth, applicantOnly, upload.single("resume"), uploadResume);

/**
 * Export Router
 * 
 * Imported in app.js:
 * import resumeRoutes from './routes/resumeroutes.js'
 * app.use('/uploadResume', resumeRoutes)
 * 
 * Resulting endpoint:
 * - POST http://localhost:5000/uploadResume
 * 
 * Why mount at '/uploadResume' in app.js?
 * - Route handler is "/" but mounted at "/uploadResume"
 * - Final path: /uploadResume + / = /uploadResume
 * - Allows adding more resume routes later: /uploadResume/history, etc.
 */
export default router;
