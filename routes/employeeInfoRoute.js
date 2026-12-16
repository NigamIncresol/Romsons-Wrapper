const express = require("express");
const router = express.Router();

const employeeInfoController = require("../controllers/employeeInfoController");

router.get("/launchpadtiles/:employeeId/:sessionId", async (req, res) => {
  console.log("🟢 Get Launchpad Tiles request received", "/employeeinfo/launchpadtiles");
  await employeeInfoController.getLaunchpadTiles(req, res);
});

router.get("/qtyrules/:employeeId/:sessionId", async (req, res) => {
  console.log("🟢 Get Qty Rules request received", "/employeeinfo/qtyrules");
  await employeeInfoController.getQtyRules(req, res);
});

router.get("/:employeeId/:sessionId", async (req, res) => {
  console.log(
    "🟢 Get Employee Info request received",
    "/employeeinfo",
  );
  await employeeInfoController.getEmployeeInfo(req, res);
});

module.exports = router;


