const axios = require("axios");
const https = require("https");
const dotenv = require("dotenv");

dotenv.config();

exports.loginUser = async (req, res) => {
  const { employeeId, password, plant } = req.body;
  try {
    const payload = { employeeId, password };
    if (plant) payload.plant = plant;

    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/AuthSet?sap-client=${process.env.SAP_CLIENT}`,
      payload,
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
        },
        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    // console.log("Response:", response.data);
    res.json(response.data.d);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    const sapMessage =
      error?.response?.data?.error?.message?.value ??
      error?.response?.data ??
      error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.logoutUser = async (req, res) => {
  const { employeeId, sessionId, plant } = req.body;

  try {
    console.log("userid", process.env.SAP_USER);
    console.log("password", process.env.SAP_PASS);

    const response = await axios.put(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/AuthSet(employeeId='` +
        employeeId +
        "',plant='" +
        plant +
        "')?sap-client=${process.env.SAP_CLIENT}",
      {
        employeeId: employeeId,
        sessionId: sessionId,
        plant: plant,
      },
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
        },

        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    // SAP OData usually wraps response in .d
    res.json(response.data?.d || response.data);
  } catch (error) {
    console.error("Logout Error:", error.response?.data || error.message);

    const sapMessage =
      error?.response?.data?.error?.message?.value ??
      error?.response?.data ??
      error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.changePassword = async (req, res) => {
  const { employeeId, oldPassword, newPassword, confirmPassword, plant } =
    req.body;

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ChangePasswordSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        employeeId,
        oldPassword,
        newPassword,
        confirmPassword,
        plant,
      },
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
        },

        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data?.d || response.data);
  } catch (error) {
    console.error(
      "Change Password Error:",
      error.response?.data || error.message,
    );

    const sapMessage =
      error?.response?.data?.error?.message?.value ??
      error?.response?.data ??
      error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.forgotPasswordOTP = async (req, res) => {
  const { employeeID, Email, plant } = req.body;

  try {
    const response = await axios.post(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ForgotPasswordSet?sap-client=${process.env.SAP_CLIENT}`,
      {
        employeeID,
        Email,
        plant,
      },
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
        },

        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data?.d || response.data);
  } catch (error) {
    console.error(
      "Forgot Password Error:",
      error.response?.data || error.message,
    );

    const sapMessage =
      error?.response?.data?.error?.message?.value ??
      error?.response?.data ??
      error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};

exports.resetPasswordWithOTP = async (req, res) => {
  const { employeeID, Otp, password, plant } = req.body;

  try {
    const response = await axios.put(
      `${process.env.SAP_BASE_URL}/sap/opu/odata/sap/ZRAKSHITH20_SRV/ForgotPasswordSet(employeeID='${employeeID}',plant='${plant}')?sap-client=${process.env.SAP_CLIENT}`,
      {
        employeeID,
        Otp,
        password,
        plant,
      },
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
        },

        auth: {
          username: process.env.SAP_USER,
          password: process.env.SAP_PASS,
        },
      },
    );

    res.json(response.data?.d || response.data);
  } catch (error) {
    console.error(
      "OTP Reset Password Error:",
      error.response?.data || error.message,
    );

    const sapMessage =
      error?.response?.data?.error?.message?.value ??
      error?.response?.data ??
      error?.message;
    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data ?? error?.message,
      message: sapMessage,
    });
  }
};


