const express = require("express");
const router = express.Router();

const operatorAssignmentController = require("../controllers/operatorAssignmentController");

router.get("/getOperationList/:employeeId/:plant/:sessionId/:orderId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get OperationList request received",
    "/operatorAssignment/getOperationList",
  );
  await operatorAssignmentController.getOperationList(req, res);
});

router.get("/getShiftList/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Shift List request received",
    "/operatorAssignment/getShiftList",
  );
  await operatorAssignmentController.getShiftList(req, res);
});

router.get("/getOperatorList/:employeeId/:plant/:sessionId/:houseId/:shiftId/:shiftDate", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Operator List request received",
    "/operatorAssignment/getOperatorList",
  );
  await operatorAssignmentController.getOperatorList(req, res);
});

router.get("/getOperatorAssignmentList/:employeeId/:plant/:sessionId/:order/:shiftId/:shiftDate", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Operator Assignment List request received",
    "/operatorAssignment/getOperatorAssignmentList",
  );
  await operatorAssignmentController.getOperatorAssignmentList(req, res);
});

router.put("/updateOperatorAssignment", async (req, res) => {
  console.log(
    "ðŸŸ¢ Update Operator Assignment request received",
    "/operatorAssignment/updateOperatorAssignment",
  );
  await operatorAssignmentController.updateOperatorAssignment(req, res);
});

router.post("/assignOperator", async (req, res) => {
  console.log(
    "ðŸŸ¢ Assign Operator request received",
    "/operatorAssignment/assignOperator",
  );
  await operatorAssignmentController.assignOperator(req, res);
});

router.delete("/deletejobcard/:employeeId/:plant/:sessionId/:order/:shiftId/:shiftDt", async (req, res) => {
  console.log("🟢 Delete Job Card request received", "/operatorAssignment/deletejobcard");
  await operatorAssignmentController.deleteJobCard(req, res);
});

module.exports = router;



