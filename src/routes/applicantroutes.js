/**
 * Applicant Routes (Additional Features)
 * =======================================
 * 
 * Purpose: Additional applicant-related operations
 * 
 * This file contains bonus features not required by assignment:
 * - Filter applicants by skills
 * - Can be extended with more applicant features
 * 
 * Note: This router is imported in app.js but may not be mounted
 * Check app.js to see if these routes are active
 */

import express from "express";
import { verifyAuth } from "../middlewares/authmiddleware.js";
import { getApplicantsBySkill } from "../controllers/applicantController.js";

/**
 * Create Express Router for Additional Applicant Features
 */
const router = express.Router();

/**
 * Filter Applicants by Skill Route
 * =================================
 * 
 * Endpoint: GET /applicants/filter?skill={skill_name}
 * Purpose: Search for applicants who have a specific skill
 * Access: Authenticated users
 * 
 * Query Parameters:
 * - skill: String - Skill name to search for
 * 
 * Example URLs:
 * - GET http://localhost:5000/applicants/filter?skill=JavaScript
 * - GET http://localhost:5000/applicants/filter?skill=React
 * 
 * How it works:
 * 1. Client sends GET request with skill parameter
 * 2. verifyAuth validates JWT token
 * 3. getApplicantsBySkill searches Profile table
 * 4. Returns applicants whose skills contain search term
 * 5. Case-insensitive search
 * 
 * Success Response (200):
 * {
 *   "success": true,
 *   "message": "Applicants with skill: JavaScript",
 *   "data": {
 *     "applicants": [
 *       {
 *         "id": 1,
 *         "userId": 5,
 *         "skills": "JavaScript, React, Node.js, MongoDB",
 *         "education": "MIT",
 *         "experience": "Google, Microsoft",
 *         "user": {
 *           "id": 5,
 *           "name": "John Doe",
 *           "email": "john@example.com",
 *           "profileHeadline": "Full Stack Developer"
 *         }
 *       },
 *       ...more applicants
 *     ]
 *   }
 * }
 * 
 * Use Cases:
 * - Admin searching for candidates with specific skills
 * - Talent pool filtering
 * - Job matching based on required skills
 * 
 * Note: This is a bonus feature not required by assignment
 */
router.get("/filter", verifyAuth, getApplicantsBySkill);

/**
 * Export Router
 * 
 * To activate these routes, add to app.js:
 * import applicantRoutes from './routes/applicantroutes.js'
 * app.use('/applicants', applicantRoutes)
 * 
 * Resulting endpoint:
 * - GET http://localhost:5000/applicants/filter?skill=JavaScript
 */
export default router;
