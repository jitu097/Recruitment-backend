/**
 * Authentication Routes
 * =====================
 * 
 * Purpose: Handle user registration and login endpoints
 * 
 * These are PUBLIC routes (no authentication required):
 * - Users must be able to signup without being logged in
 * - Users must be able to login to get authentication token
 * 
 * Routes defined here:
 * 1. POST /signup - Create new user account
 * 2. POST /login - Authenticate user and issue JWT token
 * 
 * Route Flow:
 * Client Request → Express Router → Controller Function → Database → Response
 * 
 * Why separate route files?
 * - Organize routes by feature/domain
 * - Easier to maintain and find routes
 * - Can apply middleware to group of routes
 * - Improves code readability
 */

import express from "express";
import { signup, login } from "../controllers/authController.js";

/**
 * Create Express Router
 * 
 * Router is like a mini Express app:
 * - Can define routes with get(), post(), etc.
 * - Can have its own middleware
 * - Mounted in app.js with app.use()
 * 
 * Benefits:
 * - Modular route organization
 * - Each feature has its own router
 * - Routes can be tested independently
 */
const router = express.Router();

/**
 * Signup Route
 * ============
 * 
 * Endpoint: POST /signup
 * Purpose: Register a new user in the system
 * Access: Public (no authentication required)
 * 
 * Request Body (JSON):
 * {
 *   "name": "John Doe",
 *   "email": "john@example.com",
 *   "password": "securePassword123",
 *   "userType": "Applicant" or "Admin",
 *   "profileHeadline": "Full Stack Developer" (optional),
 *   "address": "123 Main St, City" (optional)
 * }
 * 
 * How it works:
 * 1. Client sends POST request with user data
 * 2. Express routes request to this handler
 * 3. signup() controller function is called
 * 4. Controller validates data, hashes password, creates user
 * 5. Response sent back to client
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "User registered successfully",
 *   "data": {
 *     "user": {
 *       "id": 1,
 *       "name": "John Doe",
 *       "email": "john@example.com",
 *       "userType": "Applicant",
 *       ... (without password)
 *     }
 *   }
 * }
 * 
 * Error Responses:
 * - 400: Missing required fields or invalid userType
 * - 400: Email already exists
 * - 500: Server error
 * 
 * Next Steps After Signup:
 * - User should login with POST /login
 * - Receive JWT token for authentication
 * - Use token for protected endpoints
 */
router.post("/signup", signup);

/**
 * Login Route
 * ===========
 * 
 * Endpoint: POST /login
 * Purpose: Authenticate user and return JWT token
 * Access: Public (no authentication required)
 * 
 * Request Body (JSON):
 * {
 *   "email": "john@example.com",
 *   "password": "securePassword123"
 * }
 * 
 * How it works:
 * 1. Client sends POST request with credentials
 * 2. Express routes request to this handler
 * 3. login() controller function is called
 * 4. Controller finds user, verifies password, generates token
 * 5. JWT token sent back to client
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Login successful",
 *   "data": {
 *     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *     "userType": "Applicant"
 *   }
 * }
 * 
 * Error Responses:
 * - 400: Missing email or password
 * - 404: User not found (email doesn't exist)
 * - 401: Invalid credentials (wrong password)
 * - 500: Server error
 * 
 * Client Usage After Login:
 * 1. Store token (localStorage or cookies)
 * 2. Include in subsequent requests:
 *    Headers: { "Authorization": "Bearer <token>" }
 * 3. Token valid for 24 hours (configured in jwt.js)
 * 4. After expiration, user must login again
 * 
 * Security Notes:
 * - Password is never returned in response
 * - Password is compared using bcrypt (secure)
 * - Token contains user id and userType (for authorization)
 * - HTTPS should be used in production to encrypt token transmission
 */
router.post("/login", login);

/**
 * Export Router
 * 
 * This router is imported in app.js:
 * import authRoutes from './routes/authroutes.js'
 * app.use('/', authRoutes)
 * 
 * Resulting endpoints:
 * - POST http://localhost:5000/signup
 * - POST http://localhost:5000/login
 */
export default router;
