const axios = require("axios");
const https = require("https");
const dotenv = require("dotenv");

dotenv.config();

const validateSapHeaders = require("../middleware/validateSapHeaders");



exports.bulkOperatorAssign = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const body = req.body || {};

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      body,
      {
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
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

    res.json({
      response: response.data.d,
      message: response.headers["sap-message"],
    });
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

exports.submitOrderForGRN = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const body = req.body || {};

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      body,
      {
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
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

    res.json({
      response: response.data.d,
      message: response.headers["sap-message"],
    });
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

exports.getProdOrderConfirmListAll = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { plant, sessionId, employeeId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $expand: "npToConfirmation/npToItem",
          $format: "json",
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

exports.getOrderConfirmationList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { plant, sessionId, employeeId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardConfHdrSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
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

exports.getProdOrderConfirmList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { jobCardNo, plant, sessionId, employeeId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `jobCardNo eq '${jobCardNo}' and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $expand: "npToConfirmation/npToItem,npToConfirmation/NpToGrHistory",
          $format: "json",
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

exports.submitOrderConfirmation = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const body = req.body || {};

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderListSet?sap-client=${process.env.SAP_CLIENT}`,
      body,
      {
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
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

    res.json({
      response: response.data.d,
      message: response.headers["sap-message"],
    });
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

exports.getActivityDetails = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const {
    order,
    operation,
    yield: yieldVal,
    plant,
    sessionId,
    employeeId,
  } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ProductionActivitySet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${order}' and operation eq '${operation}' and yield eq ${yieldVal} and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $format: "json",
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

exports.getComponentBatchDetails = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const {
    order,
    operation,
    material,
    itemNo,
    yield: yieldVal,
    plant,
    sessionId,
    employeeId,
  } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ComponentBatchSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${order}' and operation eq '${operation}' and material eq '${material}' and itemNo eq '${itemNo}' and yield eq ${yieldVal} and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $format: "json",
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

exports.getConsumptionDetails = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const {
    order,
    operation,
    yield: yieldVal,
    plant,
    sessionId,
    employeeId,
  } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ComponentConsumpSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${order}' and operation eq '${operation}' and yield eq ${yieldVal} and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $format: "json",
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

exports.getJobCardDetails = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { jobCardNo, plant, sessionId, employeeId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `jobCardNo eq '${jobCardNo}' and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $expand: "npToItem/npToAssignment",
          $format: "json",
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

exports.getOrderDetails = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { order, plant, sessionId, employeeId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/prodOrderListSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${order}' and plant eq '${plant}' and sessionId eq '${sessionId}' and employeeId eq '${employeeId}'`,
          $expand: "npToOperation/npToComponent",
          $format: "json",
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







exports.getReworkPool = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId, order, operation, shiftId, shiftDate } = req.params;
  const filter = `Aufnr eq '${order}' and Vornr eq '${operation}' and Shfid eq '${shiftId}' and Shtdt eq datetime'${shiftDate}' and Empid eq '${employeeId}' and Sesid eq '${sessionId}'`;
  console.log("?? SAP GET URL:", `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkPoolSet?sap-client=${process.env.SAP_CLIENT}&$filter=${filter}`);

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkPoolSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: filter,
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

exports.saveRework = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const body = req.body || {};

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkEntrySet?sap-client=${process.env.SAP_CLIENT}`,
      body,
      {
        httpsAgent: new https.Agent({ rejectUnauthorized: false }),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Requested-With": "X",
          "sap-language": "EN",
          "x-rk-empid": req.params.employeeId || req.query.employeeId || req.query.empid || req.body?.employeeId || req.body?.Empid || "",
          "x-rk-sesid": req.params.sessionId || req.query.sessionId || req.body?.Sesid || req.body?.sessionId || "",
          "x-rk-appid": req.sapAppId || "",
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json({
      response: response.data.d,
      message: response.headers["sap-message"],
    });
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

exports.getSavedRework = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId, order, operation, shiftId, shiftDate } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkEntrySet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `Aufnr eq '${order}' and Vornr eq '${operation}' and Shfid eq '${shiftId}' and Shtdt eq datetime'${shiftDate}' and Empid eq '${employeeId}' and Sesid eq '${sessionId}'`,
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

exports.getAllSavedRework = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkEntrySet?sap-client=${process.env.SAP_CLIENT}`,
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

exports.deleteRework = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { rwkId } = req.params;
  const { employeeId, sessionId } = req.query;

  const sapUrl = `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ReworkEntrySet('${rwkId}')?sap-client=${process.env.SAP_CLIENT}`;
  console.log("?? SAP DELETE URL:", sapUrl);

  try {
    await axios.delete(sapUrl, {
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
    });

    res.json({ success: true, message: "Rework entry deleted successfully" });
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