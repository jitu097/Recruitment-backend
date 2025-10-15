/**
 * Resume Parser API Client
 * =========================
 * 
 * Purpose: Interface with third-party Resume Parser API to extract data from resumes
 * 
 * API Provider: APILayer (https://apilayer.com)
 * Service: Resume Parser API
 * Functionality: Extracts structured data from PDF and DOCX resume files
 * 
 * What data is extracted?
 * - Personal info: name, email, phone
 * - Skills: Programming languages, technologies, soft skills
 * - Education: Schools, universities, degrees
 * - Experience: Companies, job titles, dates
 * 
 * API Documentation: https://apilayer.com/marketplace/resume_parser-api
 * 
 * Request Flow:
 * 1. Read resume file from disk
 * 2. Send file as binary data to API
 * 3. API processes file using machine learning
 * 4. Receive structured JSON response
 * 5. Parse and store data in database
 */

import axios from "axios";
import fs from "fs";

/**
 * Resume Parser API Function
 * 
 * How it works step-by-step:
 * 1. Read the resume file from local filesystem as binary buffer
 * 2. Create POST request to Resume Parser API endpoint
 * 3. Send file data with required headers (Content-Type and API key)
 * 4. API analyzes the resume using NLP and machine learning
 * 5. Return parsed data as JSON object
 * 
 * @param {String} filePath - Absolute path to resume file on server
 * @returns {Promise<Object>} - Parsed resume data object
 * @throws {Error} - If API call fails or file cannot be read
 * 
 * Input Example:
 * filePath = "C:\\uploads\\1699876543210-John_Resume.pdf"
 * 
 * Output Example:
 * {
 *   name: "John Doe",
 *   email: "john@example.com",
 *   phone: "+1-555-0123",
 *   skills: ["JavaScript", "React", "Node.js", "MongoDB"],
 *   education: [
 *     { name: "MIT", url: "http://web.mit.edu" },
 *     { name: "Harvard University", url: "http://harvard.edu" }
 *   ],
 *   experience: [
 *     { name: "Google", dates: ["2020-01", "2023-06"], url: "http://google.com" },
 *     { name: "Microsoft", dates: ["2018-03", "2020-01"] }
 *   ]
 * }
 * 
 * API Endpoint Details:
 * - URL: https://api.apilayer.com/resume_parser/upload
 * - Method: POST
 * - Content-Type: application/octet-stream (binary file data)
 * - Authentication: API key in header
 * 
 * Error Handling:
 * - File not found: Throws error before API call
 * - Invalid file format: API returns error
 * - Network error: axios throws error
 * - API quota exceeded: API returns 429 status
 * - Invalid API key: API returns 401 status
 */
export const resumeParserAPI = async (filePath) => {
  try {
    /**
     * Step 1: Read Resume File as Binary Buffer
     * 
     * Why binary buffer?
     * - API expects raw file data, not JSON or text
     * - Buffer maintains file integrity (doesn't corrupt PDFs)
     * - Works with both PDF and DOCX formats
     * 
     * fs.readFileSync() reads entire file into memory
     * - Synchronous operation (blocks until complete)
     * - Returns Buffer object containing file bytes
     * 
     * Example:
     * filePath = "uploads/1699876543210-resume.pdf"
     * fileBuffer = <Buffer 25 50 44 46 2d 31 2e 34 0a 25 ...> (PDF binary data)
     */
    const fileBuffer = fs.readFileSync(filePath);

    /**
     * Step 2: Make POST Request to Resume Parser API
     * 
     * Using axios.post() to send HTTP POST request
     * 
     * Parameters:
     * 1. URL: API endpoint for resume parsing
     * 2. Data: File buffer (binary resume data)
     * 3. Config: Headers and other options
     * 
     * Headers Explained:
     * - Content-Type: application/octet-stream
     *   → Tells API we're sending binary file data
     *   → Not JSON, not form-data, just raw bytes
     * 
     * - apikey: Authentication header
     *   → process.env.PARSER_API_KEY: Reads from .env file (secure)
     *   → Fallback: Hardcoded key (for testing only)
     *   → In production, ALWAYS use environment variables
     * 
     * Why environment variables?
     * - Security: API keys not exposed in code
     * - Flexibility: Easy to change without code modification
     * - Different keys for dev/staging/production environments
     * 
     * API Request Example (curl equivalent):
     * curl --request POST \
     *   --url 'https://api.apilayer.com/resume_parser/upload' \
     *   --header 'Content-Type: application/octet-stream' \
     *   --header 'apikey: YOUR_API_KEY' \
     *   --data-binary '@resume.pdf'
     */
    const response = await axios.post(
      "https://api.apilayer.com/resume_parser/upload",
      fileBuffer,
      {
        headers: {
          "Content-Type": "application/octet-stream", // Binary file upload
          apikey: process.env.PARSER_API_KEY || "0bWeisRWoLj3UdXt3MXMSMWptYFIpQfS", // API authentication
        },
      }
    );

    /**
     * Step 3: Return Parsed Data
     * 
     * response.data contains the parsed resume information
     * 
     * Expected response structure:
     * {
     *   "name": "John Doe",
     *   "email": "john@example.com",
     *   "phone": "+1-555-0123",
     *   "skills": ["JavaScript", "React", "Node.js"],
     *   "education": [
     *     { "name": "MIT", "url": "http://..." }
     *   ],
     *   "experience": [
     *     { "name": "Google", "dates": ["2020-01"], "url": "http://..." }
     *   ]
     * }
     * 
     * This data is then processed in resumeController.js:
     * - Arrays are converted to comma-separated strings
     * - Stored in Profile table in database
     * - Associated with the applicant's user account
     */
    return response.data;
    
  } catch (error) {
    /**
     * Error Handling
     * 
     * Possible error scenarios:
     * 1. File read error: filePath doesn't exist
     * 2. Network error: Cannot reach API server
     * 3. API error: Invalid file format, quota exceeded, etc.
     * 4. Authentication error: Invalid or expired API key
     * 
     * Error logging:
     * - console.error() logs error for debugging
     * - Shows error message but not full stack (security)
     * - In production, log to file or monitoring service
     * 
     * Error propagation:
     * - Throws new Error to be caught by controller
     * - Controller's try-catch handles it
     * - Returns error response to client
     * 
     * Example error messages:
     * - "Resume parsing failed" (generic, shown to user)
     * - Detailed error logged to console (for developers)
     */
    console.error("Error calling Resume Parser API:", error.message);
    throw new Error("Resume parsing failed");
  }
};
