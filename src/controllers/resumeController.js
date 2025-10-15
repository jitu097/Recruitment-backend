import prisma from "../config/db.js";
import { uploadToCloud } from "../config/cloud.js";
import { resumeParserAPI } from "../utils/apiClient.js";
import { success, error } from "../utils/response.js";

/**
 * Controller to upload and parse resume (Applicant only)
 * Steps:
 * 1. Upload resume file to cloud/storage
 * 2. Call third-party API to parse resume and extract data
 * 3. Save parsed data to applicant's profile in database
 */
export const uploadResume = async (req, res) => {
  try {
    // Step 1: Check if file was uploaded
    if (!req.file) return error(res, "No file uploaded", 400);

    // Step 2: Upload resume to cloud storage and get URL
    const fileUrl = await uploadToCloud(req.file.path);

    // Step 3: Call Resume Parser API to extract information
    // This uses the third-party API provided in assignment
    const parsedData = await resumeParserAPI(req.file.path);

    // Step 4: Format the extracted data from API response
    // Convert arrays to comma-separated strings for easy storage
    const skills = Array.isArray(parsedData.skills)
      ? parsedData.skills.join(", ")
      : "";

    const education = Array.isArray(parsedData.education)
      ? parsedData.education.map((edu) => edu.name || "").join(", ")
      : "";

    const experience = Array.isArray(parsedData.experience)
      ? parsedData.experience.map((exp) => exp.name || "").join(", ")
      : "";

    // Step 5: Check if profile already exists for this user
    const existingProfile = await prisma.profile.findUnique({
      where: { userId: req.user.id },
    });

    let profile;
    if (existingProfile) {
      // Update existing profile with new resume data
      profile = await prisma.profile.update({
        where: { userId: req.user.id },
        data: {
          resumeFileAddr: fileUrl,
          skills: skills || null,
          education: education || null,
          experience: experience || null,
          name: parsedData.name || null,
          email: parsedData.email || null,
          phone: parsedData.phone || null,
        },
      });
    } else {
      // Create new profile with resume data
      profile = await prisma.profile.create({
        data: {
          userId: req.user.id,
          resumeFileAddr: fileUrl,
          skills: skills || null,
          education: education || null,
          experience: experience || null,
          name: parsedData.name || null,
          email: parsedData.email || null,
          phone: parsedData.phone || null,
        },
      });
    }

    success(res, { profile }, "Resume uploaded and parsed successfully");
  } catch (err) {
    console.error("Upload resume error:", err);
    error(res, err.message);
  }
};
