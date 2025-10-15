/**
 * Database Configuration File
 * ============================
 * 
 * Purpose: Initializes and exports the Prisma Client instance for database operations
 * 
 * How it works:
 * 1. Imports PrismaClient from @prisma/client package
 * 2. Creates a single instance of PrismaClient (singleton pattern)
 * 3. Exports this instance to be used across the application
 * 
 * Why singleton pattern?
 * - Prevents multiple database connections
 * - Ensures all parts of the application use the same database instance
 * - Optimizes connection pooling and resource management
 * 
 * Usage in other files:
 * import prisma from './config/db.js'
 * await prisma.user.findMany() // Access any database model
 */

import { PrismaClient } from "@prisma/client";

// Create a single Prisma Client instance for the entire application
const prisma = new PrismaClient();

// Export the instance to be imported and used throughout the application
export default prisma;
