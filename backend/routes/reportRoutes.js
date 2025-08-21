const express = require('express');
const router = express.Router();

// Dummy report data (replace with DB logic later if needed)
const reports = [
  { id: 1, title: "Monthly Performance", summary: "Revenue increased by 12%, lead conversion up 5%" },
  { id: 2, title: "Quarterly Overview", summary: "Overall customer engagement improved" },
];

// GET /api/reports
router.get('/', (req, res) => {
  res.json(reports);
});

module.exports = router;
