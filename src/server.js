/**
 * Server Entry Point
 * ==================
 * 
 * Purpose: Initialize and start the Express server
 * 
 * This is the main file that Node.js runs when starting the application
 * - Loads environment variables
 * - Imports Express app configuration
 * - Starts HTTP server on specified port
 * 
 * How to run:
 * - Development: npm run dev (auto-restarts on changes)
 * - Production: npm start (runs once)
 * 
 * Separation of Concerns:
 * - server.js: Server initialization and startup
 * - app.js: Express configuration and route setup
 * - This separation allows testing app without starting server
 */

// Load environment variables from .env file
// Must be called BEFORE any other imports that use process.env
import dotenv from "dotenv";
import app from "./app.js";

/**
 * Initialize Environment Variables
 * 
 * How it works:
 * 1. Reads .env file from project root
 * 2. Parses KEY=VALUE pairs
 * 3. Adds them to process.env object
 * 
 * Example .env file:
 * DATABASE_URL=postgresql://...
 * JWT_SECRET=mysecretkey
 * PORT=5000
 * PARSER_API_KEY=abc123
 * 
 * After dotenv.config():
 * process.env.DATABASE_URL = "postgresql://..."
 * process.env.JWT_SECRET = "mysecretkey"
 * etc.
 * 
 * Why use .env?
 * - Security: Keep secrets out of source code
 * - Flexibility: Different configs for dev/staging/production
 * - Convenience: Easy to change without modifying code
 */
dotenv.config();

/**
 * Determine Server Port
 * 
 * Priority:
 * 1. Use PORT from environment variable if set
 * 2. Otherwise, default to port 5000
 * 
 * Why this pattern?
 * - Cloud platforms (Heroku, AWS) set PORT automatically
 * - Local development can use .env file or default
 * - Ensures flexibility across different environments
 * 
 * Examples:
 * - Local dev: PORT not set → Uses 5000
 * - Heroku: PORT=3421 → Uses 3421
 * - Custom: PORT=8080 in .env → Uses 8080
 */
const PORT = process.env.PORT || 5000;

/**
 * Start the HTTP Server
 * 
 * How it works:
 * 1. app.listen() binds Express app to specified port
 * 2. Server starts accepting incoming HTTP requests
 * 3. Callback function runs when server is ready
 * 4. Console message confirms server is running
 * 
 * @param {Number} PORT - Port number to listen on
 * @param {Function} callback - Runs when server starts successfully
 * 
 * What happens when server starts:
 * - Opens TCP socket on specified port
 * - Listens for incoming HTTP requests
 * - Routes requests through Express middleware chain
 * - Each request goes through: cors → json parser → routes → controllers
 * 
 * Server Lifecycle:
 * 1. Node runs server.js
 * 2. dotenv loads environment variables
 * 3. app imported from app.js (routes configured)
 * 4. listen() starts server
 * 5. Server ready to handle requests
 * 
 * Console Output Example:
 * 🚀 Server running on http://localhost:5000
 * 
 * Now you can make requests:
 * POST http://localhost:5000/signup
 * POST http://localhost:5000/login
 * GET http://localhost:5000/jobs
 * etc.
 * 
 * Error Scenarios:
 * - Port already in use: Error "EADDRINUSE"
 * - No database connection: Prisma will throw error
 * - Missing .env variables: May cause runtime errors
 * 
 * Stopping the Server:
 * - Ctrl+C in terminal (SIGINT signal)
 * - Server closes all connections and exits
 */
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
