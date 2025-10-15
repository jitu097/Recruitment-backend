import prisma from "../config/db.js";
import { success, error } from "../utils/response.js";

/**
 * Controller to create a new job opening (Admin only)
 * Only authenticated admin users can post jobs
 */
export const createJob = async (req, res) => {
  try {
    const { title, description, companyName } = req.body;

    // Step 1: Validate required fields
    if (!title || !description || !companyName) {
      return error(res, "Title, description, and companyName are required", 400);
    }

    // Step 2: Create job in database with admin's user ID
    const job = await prisma.job.create({
      data: {
        title,
        description,
        companyName,
        postedById: req.user.id, // req.user comes from auth middleware
      },
    });

    success(res, { job }, "Job created successfully");
  } catch (err) {
    error(res, err.message);
  }
};

/**
 * Controller to get all job openings
 * Any authenticated user can view all jobs
 */
export const getAllJobs = async (_, res) => {
  try {
    // Fetch all jobs from database with poster details
    const jobs = await prisma.job.findMany({
      include: {
        postedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        postedOn: "desc", // Show newest jobs first
      },
    });

    success(res, { jobs }, "Jobs fetched successfully");
  } catch (err) {
    error(res, err.message);
  }
};

/**
 * Controller to get a specific job by ID (Admin only)
 * Returns job details along with list of applicants who applied
 */
export const getJobById = async (req, res) => {
  try {
    // Step 1: Parse and validate job ID from URL parameter
    const jobId = parseInt(req.params.job_id);

    if (isNaN(jobId)) {
      return error(res, "Invalid job ID", 400);
    }

    // Step 2: Fetch job with all related data
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: {
        postedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        applications: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                profileHeadline: true,
              },
            },
          },
        },
      },
    });

    // Step 3: Check if job exists
    if (!job) {
      return error(res, "Job not found", 404);
    }

    success(res, { job }, "Job details fetched successfully");
  } catch (err) {
    error(res, err.message);
  }
};

/**
 * Controller for applicants to apply for a job
 * Only applicant users can apply, and they can't apply twice to same job
 */
export const applyToJob = async (req, res) => {
  try {
    // Step 1: Get job_id from query parameter (?job_id=123)
    const jobId = parseInt(req.query.job_id);

    if (isNaN(jobId)) {
      return error(res, "Invalid job ID", 400);
    }

    // Step 2: Check if job exists
    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return error(res, "Job not found", 404);
    }

    // Step 3: Check if user has already applied to this job
    const existingApplication = await prisma.application.findUnique({
      where: {
        userId_jobId: {
          userId: req.user.id,
          jobId: jobId,
        },
      },
    });

    if (existingApplication) {
      return error(res, "You have already applied to this job", 400);
    }

    // Step 4: Create new application record
    const application = await prisma.application.create({
      data: {
        userId: req.user.id,
        jobId: jobId,
      },
    });

    // Step 5: Increment the total applications count for this job
    await prisma.job.update({
      where: { id: jobId },
      data: {
        totalApplications: {
          increment: 1,
        },
      },
    });

    success(res, { application }, "Applied to job successfully");
  } catch (err) {
    error(res, err.message);
  }
};
