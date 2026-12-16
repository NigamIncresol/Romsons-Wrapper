const express = require("express");
const router = express.Router();

const materialsController = require("../controllers/materialsController");

router.post("/requestMaterials", async (req, res) => {
  console.log(
    "ðŸŸ¢ Request Materials request received",
    "/materials/requestMaterials",
  );
  await materialsController.requestMaterials(req, res);
});

router.post("/transferMaterials", async (req, res) => {
  console.log(
    "ðŸŸ¢ Transfer Materials request received",
    "/materials/transferMaterials",
  );
  await materialsController.transferMaterials(req, res);
});

router.get("/getSingleReservation/:employeeId/:plant/:sessionId/:reservationNumber", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Single Reservation request received",
    "/materials/getSingleReservation",
  );
  await materialsController.getReservation(req, res);
});

router.get(
  "/getReservationList/:employeeId/:plant/:sessionId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Reservation List request received",
      "/materials/getReservationList",
    );
    await materialsController.getReservationList(req, res);
  },
);

router.get(
  "/getReservationByNumber/:employeeId/:plant/:sessionId/:reservationNumber",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Reservations By Reservation Number request received",
      "/materials/getReservations",
    );
    await materialsController.getReservationByNumber(req, res);
  },
);

router.get("/printMaterialReceiptSlip/:materialDoc/:materialDocYear", async (req, res) => {
  console.log("ðŸŸ¢ Print Material Receipt Slip request received", "/materials/printMaterialReceiptSlip");
  await materialsController.printMaterialReceiptSlip(req, res);
});

router.get("/printMaterialIssueSlip/:materialDoc/:materialDocYear", async (req, res) => {
  console.log("ðŸŸ¢ Print Material Issue Slip request received", "/materials/printMaterialIssueSlip");
  await materialsController.printMaterialIssueSlip(req, res);
});

router.get("/printReservationSlip/:reservationNumber", async (req, res) => {
  console.log("ðŸŸ¢ Print Reservation Slip request received", "/materials/printReservationSlip");
  await materialsController.printReservationSlip(req, res);
});

router.get("/getConfirmationList/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Confirmation List request received",
    "/materials/getConfirmationList",
  );
  await materialsController.getConfirmationList(req, res);
});

router.get("/issueDetailByDocAndYear/:materialDoc/:materialDocYear", async (req, res) => {
  console.log(
    "ðŸŸ¢ Issue Detail By Doc And Year request received",
    "/materials/issueDetailByDocAndYear",
  );
  await materialsController.issueDetailByDocAndYear(req, res);
});

router.get("/getSingleIssueDetailsByMatDocAndYear/:employeeId/:plant/:sessionId/:materialDoc/:materialDocYear", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Single Issue Details By Mat Doc And Year request received",
    "/materials/getSingleIssueDetailsByMatDocAndYear",
  );
  await materialsController.getSingleIssueDetailsByMatDocAndYear(req, res);
});

router.get("/getIssueList/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Issue List request received",
    "/materials/getIssueList",
  );
  await materialsController.getIssueList(req, res);
});

router.post("/createTransfer", async (req, res) => {
  console.log("ðŸŸ¢ Create Transfer request received", "/materials/createTransfer");
  await materialsController.createTransfer(req, res);
});

router.get("/stockinfo", async (req, res) => {
  console.log("ðŸŸ¢ Stock Info request received", "/materials/stockinfo");
  await materialsController.getStockInfo(req, res);
});

router.post("/verifyScanCheck", async (req, res) => {
  console.log("ðŸŸ¢ Verify Scan Check request received", "/materials/verifyScanCheck");
  await materialsController.verifyScanCheck(req, res);
});

router.post("/createReceiveConfirm", async (req, res) => {
  console.log(
    "ðŸŸ¢ Create Receive Confirm request received",
    "/materials/createReceiveConfirm",
  );
  await materialsController.createReceiveConfirm(req, res);
});

router.post("/confirmMaterialReceipt", async (req, res) => {
  console.log(
    "ðŸŸ¢ Confirm Material Receipt request received",
    "/materials/confirmMaterialReceipt",
  );
  await materialsController.confirmMaterialReceipt(req, res);
});

router.get(
  "/getMaterialIssue/:employeeId/:plant/:sessionId/:orderId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Material Issue request received",
      "/materials/getMaterialIssue",
    );
    await materialsController.getMaterialIssue(req, res);
  },
);

router.get(
  "/prodOrderMatList/:employeeId/:plant/:sessionId/:orderId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Production Order Material List request received",
      "/materials/prodOrderMatList",
    );
    await materialsController.getProdOrderMatList(req, res);
  },
);

router.get("/zmb51/:employeeId/:sessionId", async (req, res) => {
  console.log("ðŸŸ¢ Get ZMB51 request received", "/materials/zmb51");
  await materialsController.getZMB51(req, res);
});

module.exports = router;


