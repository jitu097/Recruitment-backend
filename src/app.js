/**
 * Express Application Configuration
 * ==================================
 * 
 * Purpose: Configure Express app with middleware and routes
 * 
 * This file is the heart of the application:
 * - Sets up Express framework
 * - Configures middleware (CORS, JSON parsing)
 * - Registers all API routes
 * - Sets up error handling
 * 
 * Request Flow Through App:
 * Client Request → CORS → JSON Parser → Routes → Controller → Response
 * If error occurs at any point → Error Handler → Error Response
 * 
 * Architecture Pattern:
 * - Model-View-Controller (MVC) without View (API only)
 * - Routes define endpoints
 * - Controllers handle business logic
 * - Models (Prisma) handle database
 */

import express from "express";
import cors from "cors";
import authRoutes from "./routes/authroutes.js";
import resumeRoutes from "./routes/resumeroutes.js";
import jobRoutes from "./routes/jobroutes.js";
import adminRoutes from "./routes/adminroutes.js";
import applicantRoutes from "./routes/applicantroutes.js";
import { errorHandler } from "./middlewares/errorhandler.js";

/**
 * Initialize Express Application
 * 
 * express() creates a new Express app instance
 * - Returns an object with methods: get(), post(), use(), listen(), etc.
 * - This app object represents our entire web application
 * - All middleware and routes are attached to this app
 */
const app = express();

/**
 * Middleware 1: CORS (Cross-Origin Resource Sharing)
 * 
 * What it does:
 * - Allows frontend apps on different domains to access this API
 * - Adds CORS headers to all responses
 * - Prevents browser security errors
 * 
 * Example scenario:
 * - Frontend: http://localhost:3000 (React app)
 * - Backend: http://localhost:5000 (This API)
 * - Without CORS: Browser blocks requests (security)
 * - With CORS: Browser allows requests
 * 
 * Default cors() allows:
 * - All origins (Access-Control-Allow-Origin: *)
 * - All methods (GET, POST, PUT, DELETE, etc.)
 * - All headers
 * 
 * Production config should be more restrictive:
 * cors({ origin: 'https://myapp.com', methods: ['GET', 'POST'] })
 * 
 * How it works:
 * - Intercepts every request
 * - Adds CORS headers to response
 * - Allows browser to proceed with request
 */
app.use(cors());

/**
 * Middleware 2: JSON Body Parser
 * 
 * What it does:
 * - Parses incoming JSON request bodies
 * - Makes parsed data available in req.body
 * - Essential for POST/PUT requests with JSON data
 * 
 * Without this middleware:
 * - req.body would be undefined
 * - Cannot access data sent by client
 * 
 * Example:
 * Client sends: { "email": "user@example.com", "password": "123456" }
 * Without parser: req.body = undefined
 * With parser: req.body = { email: "user@example.com", password: "123456" }
 * 
 * How it works:
 * 1. Checks Content-Type header (must be application/json)
 * 2. Reads request body as string
 * 3. Parses string as JSON
 * 4. Attaches parsed object to req.body
 * 5. Calls next() to proceed to routes
 * 
 * Handles these request types:
 * POST /signup with JSON body
 * POST /login with JSON body
 * POST /admin/job with JSON body
 */
app.use(express.json());

/**
 * Welcome/Root Route
 * 
 * Purpose: Provide API information and documentation
 * 
 * When accessed:
 * GET http://localhost:5000/
 * 
 * Returns:
 * - API name and version
 * - List of all available endpoints
 * - Quick reference for developers
 * 
 * Benefits:
 * - Easy to verify server is running
 * - Quick endpoint reference
 * - Helpful for new developers
 * - Acts as simple health check
 * 
 * Response format: JSON
 * Status code: 200 OK
 */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Recruitment Management System API",
    version: "1.0.0",
    endpoints: {
      auth: {
        signup: "POST /signup",
        login: "POST /login",
      },
      applicant: {
        uploadResume: "POST /uploadResume (Applicant only)",
        viewJobs: "GET /jobs (Authenticated)",
        applyToJob: "GET /jobs/apply?job_id={id} (Applicant only)",
      },
      admin: {
        createJob: "POST /admin/job (Admin only)",
        getJob: "GET /admin/job/{job_id} (Admin only)",
        getAllApplicants: "GET /admin/applicants (Admin only)",
        getApplicant: "GET /admin/applicant/{applicant_id} (Admin only)",
      },
    },
    documentation: "Check README.md for detailed API documentation",
  });
});

/**
 * Route Registration
 * ==================
 * 
 * Purpose: Connect URL paths to route handlers
 * 
 * app.use() mounts middleware/routers at specified paths
 * - First parameter: Base path
 * - Second parameter: Router to handle that path
 * 
 * How routing works:
 * 1. Request comes in: POST http://localhost:5000/login
 * 2. Express checks mounted routes in order
 * 3. Finds authRoutes mounted at "/"
 * 4. authRoutes handles "/login" path
 * 5. Executes login controller
 */

/**
 * Public Routes (Authentication)
 * 
 * Mounted at: "/"
 * Handles: /signup, /login
 * Protection: None (public access)
 * 
 * These routes MUST be public because:
 * - Users need to signup before they can login
 * - Cannot require authentication for authentication endpoints
 * 
 * Routes defined in authroutes.js:
 * - POST /signup: Create new user account
 * - POST /login: Authenticate and get JWT token
 */
app.use("/", authRoutes);

/**
 * Resume Upload Route (Applicant Only)
 * 
 * Mounted at: "/uploadResume"
 * Handles: POST /uploadResume
 * Protection: Authentication + Applicant role
 * 
 * Full path: POST /uploadResume
 * Middleware chain: verifyAuth → applicantOnly → upload.single() → uploadResume()
 * 
 * Why separate mounting?
 * - Resume upload is a distinct feature
 * - Easier to add more resume-related routes later
 * - Clear separation of concerns
 */
app.use("/uploadResume", resumeRoutes);

/**
 * Job Routes (All Authenticated Users)
 * 
 * Mounted at: "/jobs"
 * Handles: /jobs, /jobs/apply
 * Protection: Authentication required
 * 
 * Routes defined in jobroutes.js:
 * - GET /jobs: View all job openings (any authenticated user)
 * - GET /jobs/apply?job_id=123: Apply to job (Applicant only)
 * 
 * Example full paths:
 * - GET http://localhost:5000/jobs
 * - GET http://localhost:5000/jobs/apply?job_id=5
 */
app.use("/jobs", jobRoutes);

/**
 * Admin Routes (Admin Only)
 * 
 * Mounted at: "/admin"
 * Handles: All /admin/* routes
 * Protection: Authentication + Admin role
 * 
 * Routes defined in adminroutes.js:
 * - POST /admin/job: Create job opening
 * - GET /admin/job/:job_id: View job with applicants
 * - GET /admin/applicants: View all users
 * - GET /admin/applicant/:applicant_id: View applicant profile
 * 
 * Example full paths:
 * - POST http://localhost:5000/admin/job
 * - GET http://localhost:5000/admin/job/5
 * - GET http://localhost:5000/admin/applicants
 * - GET http://localhost:5000/admin/applicant/3
 * 
 * All admin routes have verifyAuth + adminOnly middleware
 * - Ensures only authenticated Admin users can access
 */
app.use("/admin", adminRoutes);

/**
 * Global Error Handler
 * ====================
 * 
 * Purpose: Catch and handle all errors in the application
 * 
 * CRITICAL: Must be the LAST middleware registered
 * 
 * Why last?
 * - Express executes middleware in order
 * - Routes are tried first
 * - If any error occurs, Express jumps to error handler
 * - If error handler is not last, some errors won't be caught
 * 
 * How it works:
 * 1. Error occurs in any route or middleware
 * 2. Express automatically calls errorHandler
 * 3. errorHandler logs error and sends response
 * 4. Prevents app crash and provides user-friendly error message
 * 
 * Example error flow:
 * Controller throws error → Express catches it → errorHandler → Client receives error response
 * 
 * Without error handler:
 * - Unhandled errors crash the server
 * - Users see generic "Cannot GET" or connection errors
 * - No logging for debugging
 */
app.use(errorHandler);

/**
 * Export Express App
 * 
 * Why export?
 * - server.js imports and starts the server
 * - Tests can import and test without starting server
 * - Separation of configuration (app.js) and execution (server.js)
 * 
 * Import in server.js:
 * import app from './app.js'
 * app.listen(5000)
 */
export default app;
