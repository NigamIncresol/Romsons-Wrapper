const axios = require("axios");
const https = require("https");
const dotenv = require("dotenv");

dotenv.config();

const validateSapHeaders = require("../middleware/validateSapHeaders");

exports.getLaunchpadTiles = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/launchpadtileSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: { $format: "json" },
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

exports.getQtyRules = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/QtyRuleSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: { $format: "json" },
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
      }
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

exports.getEmployeeInfo = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/EmpDataSet('${employeeId}')?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: { $format: "json" },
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







