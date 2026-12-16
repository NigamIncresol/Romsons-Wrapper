const express = require("express");
const router = express.Router();

const employeeInfoController = require("../controllers/employeeInfoController");

router.get("/launchpadtiles/:employeeId/:sessionId", async (req, res) => {
  console.log("ðŸŸ¢ Get Launchpad Tiles request received", "/employeeinfo/launchpadtiles");
  await employeeInfoController.getLaunchpadTiles(req, res);
});

router.get("/:employeeId/:sessionId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Employee Info request received",
    "/employeeinfo",
  );
  await employeeInfoController.getEmployeeInfo(req, res);
});

module.exports = router;


