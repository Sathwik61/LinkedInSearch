const express = require("express");
const {clearCache} = require("linkedin-jobs-api");
const linkedIn = require("linkedin-jobs-api");
const path = require("path");
const cors = require("cors")

const app = express();

const PORT = 8080;

// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(express.json());
// Dynamic jobs route
app.post("/jobs", async (req, res) => {
  linkedIn.clearCache();
    console.log(req.body)
  const queryOptions = {
    keyword: req.body.keyword || "software engineer",
    location: req.body.location || "India",
    dateSincePosted: req.body.dateSincePosted || "past Week",
    jobType: req.body.jobType || "full time",
    remoteFilter: req.body.remoteFilter || "remote",
    salary: req.body.salary || "100000",
    experienceLevel: req.body.experienceLevel || "entry level",
    limit: req.body.limit || "50",
    page: req.body.page || "0",
    has_verification: req.body.has_verification === "true",
    under_10_applicants: req.body.under_10_applicants === "true",
  };

  try {
    const response = await linkedIn.query(queryOptions);
    res.json(response);
    linkedIn.clearCache();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch jobs" });
    linkedIn.clearCache();
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
