const express = require("express");
const router = express.Router();

const productionOrderController = require("../controllers/productionOrderController");

router.get(
  "/getProductionOrders/:employeeId/:plant/:sessionId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Production Orders request received",
      "/productionOrder/getProductionOrders",
    );

    await productionOrderController.getProductionOrders(req, res);
  },
);

router.get(
  "/getProductionOrder/:employeeId/:plant/:sessionId/:orderId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Production Order request received",
      "/productionOrder/getProductionOrder",
    );

    await productionOrderController.getProductionOrder(req, res);
  },
);

router.get(
  "/getProductionOrderSummary/:employeeId/:plant/:sessionId",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Production Order Summary request received",
      "/productionOrder/getProductionOrderSummary",
    );
    await productionOrderController.getProductionOrderSummary(req, res);
  },
);

router.get(
  "/getProductionOrderFilterValues/:employeeId/:plant",
  async (req, res) => {
    console.log(
      "ðŸŸ¢ Get Production Order Filter Values request received",
      "/productionOrder/getProductionOrderFilterValues",
    );
    await productionOrderController.getProductionOrderFilterValues(req, res);
  },
);

router.get("/getJobCardList/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log(
    "ðŸŸ¢ Get Job Card List request received",
    "/productionOrder/getJobCardList",
  );
  await productionOrderController.getJobCardList(req, res);
});

router.get("/printJobCard/:order/:shiftId/:shiftDate", async (req, res) => {
  console.log(
    "ðŸŸ¢ Print Job Card request received",
    "/productionOrder/printJobCard",
  );
  await productionOrderController.printJobCard(req, res);
});

router.get("/getJobCardVersions/:employeeId/:plant/:sessionId", async (req, res) => {
  console.log("ðŸŸ¢ Get Job Card Versions request received", "/productionOrder/getJobCardVersions");
  await productionOrderController.getJobCardVersions(req, res);
});

router.get("/getOrderReleaseLog/:employeeId/:sessionId", async (req, res) => {
  console.log("ðŸŸ¢ Get Order Release Log request received", "/productionOrder/getOrderReleaseLog");
  await productionOrderController.getOrderReleaseLog(req, res);
});

router.post("/releaseProdOrder", async (req, res) => {
  console.log(
    "ðŸŸ¢ Release Production Order request received",
    "/productionOrder/releaseProdOrder",
  );
  await productionOrderController.releaseProdOrder(req, res);
});

module.exports = router;


