const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, complaintController.addComplaint);
router.get('/', auth, complaintController.getAllComplaints);
router.get('/search', auth, complaintController.searchComplaintByLocation);
router.put('/:id', auth, complaintController.updateComplaintStatus);

module.exports = router;
