const Complaint = require("../models/complaint");

const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({
      createdAt: -1,
    });

    res.json(complaints);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching complaints",
    });
  }
};

const addComplaint = async (req, res) => {
  try {
    console.log(req.body);

    const complaint = await Complaint.create(
      req.body
    );

    res.status(201).json(complaint);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error submitting complaint",
    });
  }
};

const updateComplaint = async (req, res) => {
  try {
    const complaint =
      await Complaint.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(complaint);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Update failed",
    });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    await Complaint.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Delete failed",
    });
  }
};

module.exports = {
  getComplaints,
  addComplaint,
  updateComplaint,
  deleteComplaint,
};