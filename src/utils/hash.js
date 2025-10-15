/**
 * Password Hashing Utility Functions
 * ===================================
 * 
 * Purpose: Secure password storage and verification using bcrypt
 * 
 * Why bcrypt?
 * - Industry-standard password hashing algorithm
 * - Automatically handles salt generation
 * - Slow by design to prevent brute-force attacks
 * - One-way hashing (cannot reverse to get original password)
 * 
 * Security Flow:
 * 1. User signs up → hashPassword() → Store hashed password in database
 * 2. User logs in → comparePassword() → Verify against stored hash
 */

import bcrypt from "bcrypt";

/**
 * Hash Password Function
 * 
 * How it works:
 * 1. Takes plain text password as input
 * 2. Generates a random salt (10 rounds = 2^10 iterations)
 * 3. Combines salt + password and hashes them together
 * 4. Returns the hashed password string (includes salt)
 * 
 * @param {String} password - Plain text password from user input
 * @returns {Promise<String>} - Hashed password (safe to store in database)
 * 
 * Salt Rounds (10):
 * - Higher number = more secure but slower
 * - 10 rounds is the recommended balance
 * - Each round doubles the computation time
 * 
 * Example:
 * Input: "myPassword123"
 * Output: "$2b$10$N9qo8uLOickgx2ZMRZoMye.IjefKe7HmZ8QfmqbQdG5Y5aL6/0m9u"
 */
export const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

/**
 * Compare Password Function
 * 
 * How it works:
 * 1. Takes plain text password (from login) and stored hash
 * 2. Extracts the salt from the stored hash
 * 3. Hashes the plain password with the same salt
 * 4. Compares the new hash with the stored hash
 * 5. Returns true if they match, false otherwise
 * 
 * @param {String} password - Plain text password from login attempt
 * @param {String} hash - Stored hashed password from database
 * @returns {Promise<Boolean>} - true if passwords match, false otherwise
 * 
 * Security Note:
 * - Never compare passwords as plain text
 * - bcrypt.compare() uses constant-time comparison to prevent timing attacks
 * - Even if passwords don't match, comparison takes same amount of time
 * 
 * Example:
 * const isValid = await comparePassword("myPassword123", storedHash)
 * if (isValid) { // Allow login } else { // Reject login }
 */
export const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
