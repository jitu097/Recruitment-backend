import prisma from "../config/db.js";
import { success, error } from "../utils/response.js";

/**
 * Controller to get all users/applicants in the system (Admin only)
 * Returns basic info of all registered users
 */
export const getAllApplicants = async (req, res) => {
  try {
    // Fetch all users with selected fields only
    const applicants = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        userType: true,
        profileHeadline: true,
        address: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc", // Show newest users first
      },
    });

    success(res, { applicants }, "All users fetched successfully");
  } catch (err) {
    error(res, err.message);
  }
};

/**
 * Controller to get detailed info of a specific applicant (Admin only)
 * Returns user info along with parsed resume data
 */
export const getApplicantById = async (req, res) => {
  try {
    // Step 1: Parse and validate applicant ID from URL
    const applicantId = parseInt(req.params.applicant_id);

    if (isNaN(applicantId)) {
      return error(res, "Invalid applicant ID", 400);
    }

    // Step 2: Fetch applicant with profile data (resume info)
    const applicant = await prisma.user.findUnique({
      where: { id: applicantId },
      select: {
        id: true,
        name: true,
        email: true,
        userType: true,
        profileHeadline: true,
        address: true,
        createdAt: true,
        profile: true, // This includes all parsed resume data
      },
    });

    // Step 3: Check if applicant exists
    if (!applicant) {
      return error(res, "Applicant not found", 404);
    }

    success(res, { applicant }, "Applicant data fetched successfully");
  } catch (err) {
    error(res, err.message);
  }
};

export const getApplicantsBySkill = async (req, res) => {
  try {
    const { skill } = req.query;

    if (!skill) {
      return error(res, "Skill parameter is required", 400);
    }

    const applicants = await prisma.profile.findMany({
      where: {
        skills: {
          contains: skill,
          mode: "insensitive",
        },
      },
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
    });

    success(res, { applicants }, `Applicants with skill: ${skill}`);
  } catch (err) {
    error(res, err.message);
  }
};
