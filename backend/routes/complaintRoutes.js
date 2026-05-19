import express from "express";
import Complaint from "../models/complaint.js";

const router = express.Router();

// GET ALL COMPLAINTS
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({
      createdAt: -1,
    });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// CREATE COMPLAINT
router.post("/", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);

    const savedComplaint =
      await complaint.save();

    res.status(201).json(savedComplaint);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// MARK RESOLVED
router.put("/:id", async (req, res) => {
  try {
    const updatedComplaint =
      await Complaint.findByIdAndUpdate(
        req.params.id,
        {
          status: "Resolved",
        },
        {
          new: true,
        }
      );

    res.json(updatedComplaint);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Complaint.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;