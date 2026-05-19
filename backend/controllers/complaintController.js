const Complaint = require('../models/Complaint');

exports.addComplaint = async (req, res) => {
  try {
    const { name, email, title, description, category, location } = req.body;
    if (!title || !email) {
        return res.status(400).json({ error: 'Validation error: Missing title or email' });
    }
    // simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email' });
    }

    const complaint = new Complaint({ name, email, title, description, category, location });
    await complaint.save();
    res.status(201).json({ message: 'Complaint stored successfully', complaint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const complaint = await Complaint.findByIdAndUpdate(id, { status }, { new: true });
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.status(200).json({ message: 'Updated status shown', complaint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.searchComplaintByLocation = async (req, res) => {
  try {
    const { location } = req.query;
    if (!location) {
        return res.status(400).json({ error: 'Location is required' });
    }
    const complaints = await Complaint.find({ location: { $regex: location, $options: 'i' } });
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
