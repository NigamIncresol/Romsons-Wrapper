const axios = require("axios");
const https = require("https");
const dotenv = require("dotenv");

dotenv.config();

const validateSapHeaders = require("../middleware/validateSapHeaders");

exports.getOperationList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { orderId, employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OperationSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${orderId}' and employeeId eq '${employeeId}' and plant eq '${plant}' and sessioId eq '${sessionId}'`,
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

exports.getOperatorList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { plant, houseId, shiftId, employeeId, sessionId, shiftDate } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OperatorSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `plant eq '${plant}' and houseId eq '${houseId}' and shiftId eq '${shiftId}' and shiftDate eq datetime'${shiftDate}' and employeeId eq '${employeeId}' and sessionId eq '${sessionId}'`,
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

exports.getShiftList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId } = req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/shiftSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `plant eq '${plant}'`,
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

exports.getOperatorAssignmentList = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { order, shiftId, shiftDate, employeeId, plant, sessionId } =
    req.params;

  try {
    const response = await axios.get(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OperatorAssignmentSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        params: {
          $filter: `order eq '${order}' and shiftId eq '${shiftId}' and shiftDate eq datetime'${shiftDate}' and employeeId eq '${employeeId}' and plant eq '${plant}' and sessionId eq '${sessionId}'`,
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

exports.updateOperatorAssignment = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const {
    order,
    shiftId,
    employeeId,
    operation,
    plannedHrs,
    freeHrs,
    targetQty,
    shiftDate,
    sessionId,
    plant,
    status,
    unit,
  } = req.body || {};
  // console.log("req.body", req.body);

  if (!order || !shiftId || !employeeId || !operation) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: order, shiftId, employeeId, operation",
    });
  }

  try {
    await axios.put(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OperatorAssignmentSet(order='${order}',operation='${operation}',shiftId='${shiftId}',employeeId='${employeeId}',shiftDate=datetime'${shiftDate}')?sap-client=${process.env.SAP_CLIENT}`,
      {
        order,
        shiftId,
        employeeId,
        operation,
        plannedHrs,
        freeHrs,
        shiftDate,
        targetQty,
        sessionId,
        plant,
        status,
        unit,
      },
      {
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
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

    return res.status(204).send();
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    return res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: error?.response?.data?.error?.message?.value ?? error?.response?.data ?? error?.message,
    });
  }
};

exports.assignOperator = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const {
    order,
    plant,
    shiftDate,
    sessionId,
    operation,
    shiftId,
    status,
    employeeId,
    houseId,
    plannedHrs,
    freeHrs,
    targetQty,
    unit,
  } = req.body || {};

  // Basic validation: fail fast if required fields are missing
  if (!order || !shiftId || !employeeId || !operation) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: order, shiftId, employeeId, operation",
    });
  }

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/OperatorAssignmentSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        order,
        plant,
        shiftDate,
        sessionId,
        operation,
        shiftId,
        status,
        employeeId,
        houseId,
        plannedHrs,
        freeHrs,
        targetQty,
        unit,
      },
      {
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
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

    // SAP OData typically wraps result in response.data.d, but keep fallback
    return res.status(200).json(response.data?.d ?? response.data);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    return res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: error?.response?.data?.error?.message?.value ?? error?.response?.data ?? error?.message,
    });
  }
};







exports.deleteJobCard = async (req, res) => {
  if (!validateSapHeaders(req, res)) return;
  const { employeeId, plant, sessionId, order, shiftId, shiftDt } = req.params;
  const sapUrl = `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/JobCardListSet(order='${order}',shiftId='${shiftId}',shiftDt=datetime'${shiftDt}')?sap-client=${process.env.SAP_CLIENT}`;
  console.log("?? SAP DELETE URL:", sapUrl);

  try {
    const response = await axios.delete(
      sapUrl,
      {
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

    res.json({
      response: response.data?.d || response.data,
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

