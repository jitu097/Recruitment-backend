/**
 * JWT (JSON Web Token) Utility Functions
 * =======================================
 * 
 * Purpose: Handle user authentication tokens for secure API access
 * 
 * What is JWT?
 * - A secure way to transmit information between parties
 * - Contains user data (id, userType, email) in encoded format
 * - Signed with a secret key to prevent tampering
 * - Stateless authentication (no server-side session storage needed)
 * 
 * JWT Structure: header.payload.signature
 * - Header: Token type and algorithm (HS256)
 * - Payload: User data (id, userType, email, expiration)
 * - Signature: Encrypted hash to verify authenticity
 * 
 * Authentication Flow:
 * 1. User logs in → generateToken() → Send token to client
 * 2. Client stores token (localStorage/cookies)
 * 3. Client sends token in Authorization header for protected routes
 * 4. Server verifies token → verifyToken() → Allow/Deny access
 */

import jwt from "jsonwebtoken";

/**
 * Generate JWT Token Function
 * 
 * How it works:
 * 1. Takes user object with id, userType, and email
 * 2. Creates payload with user information
 * 3. Signs the payload with JWT_SECRET from environment variables
 * 4. Sets expiration time to 1 day (24 hours)
 * 5. Returns the generated token string
 * 
 * @param {Object} user - User object from database (after successful login)
 * @param {Number} user.id - User's unique ID
 * @param {String} user.userType - "Admin" or "Applicant"
 * @param {String} user.email - User's email address
 * @returns {String} - JWT token string
 * 
 * Token Payload includes:
 * - id: For identifying which user made the request
 * - userType: For role-based access control (Admin vs Applicant)
 * - email: Additional identifier
 * - iat (issued at): Automatically added by jwt.sign()
 * - exp (expires): Set to 1 day from creation
 * 
 * Example:
 * const token = generateToken({ id: 1, userType: "Admin", email: "admin@example.com" })
 * // Returns: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 * 
 * Client Usage:
 * Headers: { "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
 */
export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, userType: user.userType, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

/**
 * Verify JWT Token Function
 * 
 * How it works:
 * 1. Takes token string from client's Authorization header
 * 2. Verifies signature using JWT_SECRET
 * 3. Checks if token has expired
 * 4. If valid, returns decoded payload with user data
 * 5. If invalid or expired, throws an error
 * 
 * @param {String} token - JWT token from Authorization header
 * @returns {Object} - Decoded payload with user information
 * @throws {Error} - If token is invalid, expired, or tampered with
 * 
 * Verification Steps:
 * 1. Check if signature is valid (prevents tampering)
 * 2. Check if token has expired (security measure)
 * 3. Decode and return payload
 * 
 * Example:
 * try {
 *   const decoded = verifyToken(token)
 *   // decoded = { id: 1, userType: "Admin", email: "admin@example.com", iat: ..., exp: ... }
 * } catch (error) {
 *   // Token is invalid or expired
 * }
 * 
 * Used in: authmiddleware.js to protect routes
 */
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
