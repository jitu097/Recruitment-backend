/**
 * Application Constants
 * =====================
 * 
 * Purpose: Centralized storage for constant values used throughout the application
 * 
 * Benefits:
 * - Single source of truth for constant values
 * - Easy to update values in one place
 * - Prevents typos and inconsistencies
 * - Improves code maintainability
 */

/**
 * User Type Constants
 * 
 * Defines the two types of users in the system:
 * - ADMIN: Can create jobs, view all applicants, manage system
 * - APPLICANT: Can upload resume, view jobs, apply to jobs
 * 
 * Usage:
 * - In validation: if (userType === USER_TYPES.ADMIN)
 * - In middleware: req.user.userType === USER_TYPES.APPLICANT
 * - In database: userType field stores these exact string values
 * 
 * Why constants?
 * - Prevents spelling errors ("Applicant" vs "applicant")
 * - IDE auto-completion support
 * - Easy to refactor if needed
 */
export const USER_TYPES = {
  ADMIN: "Admin",
  APPLICANT: "Applicant",
};

/**
 * Allowed File Types for Resume Upload
 * 
 * MIME types for file validation:
 * - application/pdf: PDF documents
 * - application/vnd.openxmlformats-officedocument.wordprocessingml.document: DOCX files (Microsoft Word)
 * 
 * How it's used:
 * 1. Multer middleware checks file.mimetype against this array
 * 2. If file type matches, upload is allowed
 * 3. If file type doesn't match, upload is rejected with error
 * 
 * Why only PDF and DOCX?
 * - Assignment requirement: Only PDF and DOCX formats allowed
 * - Resume Parser API supports these formats
 * - Most common resume formats in professional settings
 * 
 * Security Note:
 * - Always validate file types on server-side (not just client-side)
 * - MIME type checking prevents malicious file uploads
 * - Protects against security vulnerabilities
 * 
 * Usage in: uploadmiddleware.js fileFilter function
 */
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
