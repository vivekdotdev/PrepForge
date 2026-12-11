const reportModel = require("../models/report.model.js");
const pdfParse = require("pdf-parse");
const {generateInterviewReport, generateResumePdf} = require("../services/ai.service.js");

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */

async function generateInterviewReportContoller(req, res) {

  const jobDescription = typeof req.body?.jobDescription === "string" ? req.body.jobDescription.trim() : "";
  const selfDescription = typeof req.body?.selfDescription === "string" ? req.body.selfDescription.trim() : "";

  if (!jobDescription || jobDescription.length > 5000 || selfDescription.length > 5000) {
    return res.status(400).json({ message: "Provide a job description (up to 5,000 characters) and keep the profile under 5,000 characters." });
  }
  if (!req.file && !selfDescription) {
    return res.status(400).json({ message: "Add a PDF résumé or a short profile." });
  }

  let resume = "";
  if (req.file) {
    if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
      return res.status(400).json({ message: "Upload a valid PDF résumé." });
    }
    const parser = new pdfParse.PDFParse({ data: Uint8Array.from(req.file.buffer) });
    try {
      resume = (await parser.getText()).text.trim();
    } catch {
      return res.status(400).json({ message: "This PDF could not be read. Try a text-based PDF or use the profile field." });
    } finally {
      await parser.destroy();
    }
    if (!resume && !selfDescription) {
      return res.status(400).json({ message: "No text was found in the PDF. Add a short profile or upload a text-based PDF." });
    }
  }

  const interviewReportByAi = await generateInterviewReport({
    resume,
    selfDescription,
    jobDescription,
  });
  
  const InterviewReport = await reportModel.create({
      user: req.user.id,
      resume,
      selfDescription,
      jobDescription,
      ...interviewReportByAi,
    });

    res.status(201).json({
        message: "Report generated successfully",
        InterviewReport
    });   
}

/**
 * @description Contoller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req,res) {

  const { interviewId } = req.params;

  const interviewReport = await reportModel.findOne({
    _id: interviewId,
    user: req.user.id
  })

  if(!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found"
    });
  }

  res.status(200).json({
    message: "Interview report fetched successfully.",
    interviewReport
  });

}

/**
 * @description Controller to get all interview report of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
  const interviewReports = await reportModel.find({
    user: req.user.id}).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

    res.status(200).json({
      message: "Interview report fetched successfully.",
      interviewReports
    });
}

/**
 * @description Contoller to generate resume PDF based on user self description, resume and job description
 */
async function generateResumePdfController(req, res) {
  const {interviewReportId} = req.params;

  const interviewReport = await reportModel.findOne({ _id: interviewReportId, user: req.user.id });

  if(!interviewReport) {
    return res.status(404).json({
      message:"Interview report not found"
    })
  }

  const {resume, jobDescription, selfDescription } = interviewReport;

  const pdfBuffer = await generateResumePdf({resume, jobDescription, selfDescription});

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
  })

  res.send(Buffer.from(pdfBuffer));
}

module.exports = {
  generateInterviewReportContoller,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController,
};
