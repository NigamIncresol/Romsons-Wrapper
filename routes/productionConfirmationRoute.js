const express = require("express");
const router = express.Router();

const productionConfirmationController = require("../controllers/productionConfirmationController");


router.post("/bulkoperatorassign", async (req, res) => {
  console.log("ðŸŸ¢ Bulk Operator Assign request received", "/productionconfirmation/bulkoperatorassign");
  await productionConfirmationController.bulkOperatorAssign(req, res);
});

router.post("/submitorderforgrn", async (req, res) => {
  console.log(
    "ðŸŸ¢ Submit Order For GRN request received",
    "/productionconfirmation/submitorderforgrn",
  );
  await productionConfirmationController.submitOrderForGRN(req, res);
});

router.get(
  "/orderconfirmationlist/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log("ðŸŸ¢ Get Order Confirmation List request received", "/productionconfirmation/orderconfirmationlist");
    await productionConfirmationController.getOrderConfirmationList(req, res);
  },
);

router.get(
  "/prodorderconfirmlistall/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log("ðŸŸ¢ Get Prod Order Confirm List All request received", "/productionconfirmation/prodorderconfirmlistall");
    await productionConfirmationController.getProdOrderConfirmListAll(req, res);
  },
);

router.get(
  "/prodorderconfirmlist/:jobCardNo/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Prod Order Confirm List request received",
      "/productionconfirmation/prodorderconfirmlist",
    );
    await productionConfirmationController.getProdOrderConfirmList(req, res);
  },
);

router.post("/submitorderconfirmation", async (req, res) => {
  console.log(
    "ðŸŸ¢ Submit Order Confirmation request received",
    "/productionconfirmation/submitorderconfirmation",
  );
  await productionConfirmationController.submitOrderConfirmation(req, res);
});

router.get(
  "/activitydetails/:order/:operation/:yield/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Activity Details request received",
      "/productionconfirmation/activitydetails",
    );
    await productionConfirmationController.getActivityDetails(req, res);
  },
);

router.get(
  "/componentbatchdetails/:order/:operation/:material/:itemNo/:yield/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Component Batch Details request received",
      "/productionconfirmation/componentbatchdetails",
    );
    await productionConfirmationController.getComponentBatchDetails(req, res);
  },
);

router.get(
  "/consumptiondetails/:order/:operation/:yield/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Consumption Details request received",
      "/productionconfirmation/consumptiondetails",
    );
    await productionConfirmationController.getConsumptionDetails(req, res);
  },
);

router.get(
  "/jobcarddetails/:jobCardNo/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Job Card Details request received",
      "/productionconfirmation/jobcarddetails",
    );
    await productionConfirmationController.getJobCardDetails(req, res);
  },
);

router.get(
  "/orderdetails/:order/:plant/:sessionId/:employeeId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Order Details request received",
      "/productionconfirmation/orderdetails",
    );
    await productionConfirmationController.getOrderDetails(req, res);
  },
);

router.get("/allsavedrework/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log("ðŸŸ¢ Get All Saved Rework request received", "/productionconfirmation/allsavedrework");
  await productionConfirmationController.getAllSavedRework(req, res);
});

router.get("/savedrework/:employeeId/:plant/:sessionId/:order/:operation/:shiftId/:shiftDate", async (req, res) => {
  console.log("ðŸŸ¢ Get Saved Rework request received", "/productionconfirmation/savedrework");
  await productionConfirmationController.getSavedRework(req, res);
});

router.post("/saverework", async (req, res) => {
  console.log("ðŸŸ¢ Save Rework request received", "/productionconfirmation/saverework");
  await productionConfirmationController.saveRework(req, res);
});

router.get("/reworkpool/:employeeId/:plant/:sessionId/:order/:operation/:shiftId/:shiftDate", async (req, res) => {
  console.log("ðŸŸ¢ Get Rework Pool request received", "/productionconfirmation/reworkpool");
  await productionConfirmationController.getReworkPool(req, res);
});

router.delete("/deleterework/:rwkId", async (req, res) => {
  console.log("ðŸŸ¢ Delete Rework request received", "/productionconfirmation/deleterework");
  await productionConfirmationController.deleteRework(req, res);
});

module.exports = router;


