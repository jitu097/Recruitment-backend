/**
 * File Upload Middleware Configuration
 * =====================================
 * 
 * Purpose: Handle resume file uploads with validation using Multer
 * 
 * What is Multer?
 * - Node.js middleware for handling multipart/form-data
 * - Used specifically for file uploads
 * - Provides file validation, storage options, and file access
 * 
 * Security Features:
 * 1. File type validation (only PDF and DOCX)
 * 2. Unique filename generation (prevents overwrites)
 * 3. Storage location control
 * 
 * Upload Flow:
 * Client sends file → Multer checks fileFilter → Saves to uploads/ → Controller processes it
 */

import multer from "multer";
import { ALLOWED_FILE_TYPES } from "../utils/constant.js";

/**
 * Storage Configuration
 * 
 * How it works:
 * 1. Defines WHERE files are saved (destination)
 * 2. Defines HOW files are named (filename)
 * 3. Multer uses this configuration to store uploaded files
 * 
 * diskStorage vs memoryStorage:
 * - diskStorage: Saves files to disk (our choice)
 * - memoryStorage: Keeps files in RAM (temporary, for processing only)
 * 
 * Why diskStorage?
 * - Need to read file later for Resume Parser API
 * - Persistent storage until processing is complete
 * - Can be deleted after cloud upload in production
 */
const storage = multer.diskStorage({
  /**
   * Destination Function
   * 
   * Purpose: Specify folder where uploaded files will be stored
   * 
   * @param {Object} _ - Request object (not needed, so using underscore)
   * @param {Object} file - Uploaded file object
   * @param {Function} cb - Callback function to set destination
   * 
   * How it works:
   * - All uploaded files go to "uploads/" directory
   * - Directory must exist (create it manually or with code)
   * - Relative path from project root
   * 
   * Callback Format: cb(error, destination)
   * - cb(null, "uploads/") = No error, save to uploads folder
   */
  destination: "uploads/",
  
  /**
   * Filename Function
   * 
   * Purpose: Generate unique filenames to prevent overwriting existing files
   * 
   * @param {Object} _ - Request object (not needed)
   * @param {Object} file - Uploaded file object with originalname, mimetype, etc.
   * @param {Function} cb - Callback function to set filename
   * 
   * How it works:
   * 1. Date.now() = Current timestamp in milliseconds (e.g., 1699876543210)
   * 2. file.originalname = Original filename from user's computer
   * 3. Combine: timestamp-originalname
   * 
   * Example:
   * - User uploads "John_Resume.pdf"
   * - Saved as "1699876543210-John_Resume.pdf"
   * - Even if another "John_Resume.pdf" is uploaded, timestamp differs
   * 
   * Benefits:
   * - Prevents file overwriting (each upload has unique timestamp)
   * - Keeps original filename for reference
   * - Easy to sort files by upload time
   * 
   * Callback Format: cb(error, filename)
   * - cb(null, filename) = No error, use this filename
   */
  filename: (_, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

/**
 * File Filter Function
 * 
 * Purpose: Validate file types before accepting uploads
 * 
 * @param {Object} _ - Request object (not needed)
 * @param {Object} file - Uploaded file object
 * @param {String} file.mimetype - MIME type of uploaded file
 * @param {Function} cb - Callback function to accept or reject file
 * 
 * How it works:
 * 1. Check if file.mimetype is in ALLOWED_FILE_TYPES array
 * 2. If allowed (PDF or DOCX), call cb(null, true) to accept file
 * 3. If not allowed, call cb(error) to reject file
 * 
 * MIME Type Examples:
 * - PDF: "application/pdf"
 * - DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
 * - JPG: "image/jpeg" (REJECTED)
 * - TXT: "text/plain" (REJECTED)
 * 
 * Security Importance:
 * - Prevents malicious file uploads (exe, scripts, etc.)
 * - Ensures Resume Parser API only receives compatible files
 * - Client-side validation can be bypassed, server-side is critical
 * 
 * Callback Format: cb(error, acceptFile)
 * - cb(null, true) = No error, accept the file
 * - cb(error, false) = Error occurred, reject the file
 * 
 * Example Flow:
 * User uploads resume.pdf → mimetype = "application/pdf" → In ALLOWED_FILE_TYPES → Accepted
 * User uploads image.jpg → mimetype = "image/jpeg" → Not in ALLOWED_FILE_TYPES → Rejected
 */
const fileFilter = (_, file, cb) => {
  // Check if file's MIME type is in the allowed list
  if (ALLOWED_FILE_TYPES.includes(file.mimetype)) {
    // File type is allowed (PDF or DOCX)
    cb(null, true);
  } else {
    // File type is not allowed
    cb(new Error("Invalid file type. Only PDF and DOCX allowed."), false);
  }
};

/**
 * Multer Configuration Export
 * 
 * Purpose: Create and export configured multer instance
 * 
 * Configuration Options:
 * - storage: Where and how to save files (defined above)
 * - fileFilter: What file types to accept (defined above)
 * 
 * Usage in Routes:
 * router.post('/uploadResume', upload.single('resume'), uploadResume)
 * 
 * Multer Methods:
 * - .single('fieldname'): Accepts single file with specified field name
 * - .array('fieldname', maxCount): Accepts multiple files
 * - .fields([{name: 'field1'}, {name: 'field2'}]): Accepts multiple fields
 * 
 * In our case:
 * - upload.single('resume'): Expects one file with field name "resume"
 * - File will be available in controller as req.file
 * - req.file contains: originalname, filename, path, mimetype, size, etc.
 * 
 * Complete Upload Flow:
 * 1. Client sends POST request with multipart/form-data
 * 2. Multer intercepts request
 * 3. fileFilter validates file type
 * 4. If valid, storage saves file to uploads/ with unique name
 * 5. Controller receives req.file with file information
 * 6. Controller processes file (parse resume, upload to cloud, etc.)
 */
export const upload = multer({ storage, fileFilter });
