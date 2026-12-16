const axios = require("axios");
const https = require("https");
const dotenv = require("dotenv");

dotenv.config();

const validateSapHeaders = require("../middleware/validateSapHeaders");

exports.getProductionOrders = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `employeeId eq '${employeeId}' and plant eq '${plant}' and sessionId eq '${sessionId}'`,
        },
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.getProductionOrder = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId, orderId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderListSet('${orderId}')?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `employeeId eq '${employeeId}' and plant eq '${plant}' and sessionId eq '${sessionId}'`,
        },
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};
exports.getProductionOrderFilterValues = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/zprd_details`,
      {
        params: {
          plant,
          employee_code: employeeId,
          "sap-client": "690",
        },
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.releaseProdOrder = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { order, employeeId, sessionId, plant } = req.body || {};

  if (!order || !employeeId || !sessionId || !plant) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: order, employeeId, sessionId, plant",
    });
  }

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderListSet?sap-client=${process.env.SAP_CLIENT}`,
      { order, employeeId, sessionId, plant },
      {
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.getJobCardList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $format: "json",
          $filter: `employeeId eq '${employeeId}' and plant eq '${plant}' and sessionId eq '${sessionId}'`,
        },
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.printJobCard = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { order, shiftId, shiftDate } = req.params;
  const { employeeId, sessionId, plant } = req.query;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardSet(order='${order}',shiftId='${shiftId}',shiftDt=datetime'${shiftDate}')/$value?sap-client=${process.env.SAP_CLIENT}`,
      {
        responseType: "arraybuffer",
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/pdf",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": employeeId || "",
          "x-rk-sesid": sessionId || "",
          "x-rk-appid": req.sapAppId || "",
          "x-rk-plant": plant || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename="job_card_${order}.pdf"`);
    res.send(response.data);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.getProductionOrderSummary = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderSummaryListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `employeeId eq '${employeeId}' and plant eq '${plant}' and sessionId eq '${sessionId}'`,
        },
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.query.sesid || req.body?.sessionId || req.body?.Sesid || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};







exports.getJobCardVersions = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardVersionSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `Empid eq '${employeeId}' and Werks eq '${plant}' and Sesid eq '${sessionId}'`,
          $expand: "npToItems",
          $format: "json",
        },
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": employeeId || "",
          "x-rk-sesid": sessionId || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.getOrderReleaseLog = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OrderReleaseLogSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `Empid eq '${employeeId}' and Sesid eq '${sessionId}'`,
          $format: "json",
        },
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
        headers: {
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": employeeId || "",
          "x-rk-sesid": sessionId || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage = error?.response?.data?.error?.message?.value
      ?? error?.response?.data ?? error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};


