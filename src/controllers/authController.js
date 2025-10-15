import prisma from "../config/db.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";
import { success, error } from "../utils/response.js";

/**
 * Controller for user signup/registration
 * Creates a new user account with either Admin or Applicant role
 */
export const signup = async (req, res) => {
  try {
    // Extract user details from request body
    const { name, email, password, userType, profileHeadline, address } = req.body;

    // Step 1: Validate required fields
    if (!name || !email || !password || !userType) {
      return error(res, "Name, email, password, and userType are required", 400);
    }

    // Step 2: Validate userType - only Admin or Applicant allowed
    if (!["Admin", "Applicant"].includes(userType)) {
      return error(res, "UserType must be either 'Admin' or 'Applicant'", 400);
    }

    // Step 3: Check if user with same email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return error(res, "User with this email already exists", 400);
    }

    // Step 4: Hash password for security (never store plain passwords)
    const hashed = await hashPassword(password);

    // Step 5: Create new user in database
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        userType,
        profileHeadline: profileHeadline || null,
        address: address || null,
      },
    });

    // Step 6: Remove password from response for security
    const { password: _, ...userWithoutPassword } = user;

    success(res, { user: userWithoutPassword }, "User registered successfully");
  } catch (err) {
    error(res, err.message);
  }
};

/**
 * Controller for user login/authentication
 * Validates credentials and returns JWT token
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Validate required fields
    if (!email || !password) {
      return error(res, "Email and password are required", 400);
    }

    // Step 2: Find user by email in database
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return error(res, "User not found", 404);

    // Step 3: Compare provided password with stored hashed password
    const match = await comparePassword(password, user.password);
    if (!match) return error(res, "Invalid credentials", 401);

    // Step 4: Generate JWT token for authenticated session
    const token = generateToken(user);
    
    // Step 5: Return token and user type to client
    success(res, { token, userType: user.userType }, "Login successful");
  } catch (err) {
    error(res, err.message);
  }
};
