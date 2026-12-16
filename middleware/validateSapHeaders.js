const validateSapHeaders = (req, res) => {
  const employeeId =
    req.params.employeeId ||
    req.query.employeeId ||
    req.query.empid ||
    req.body?.employeeId ||
    req.body?.Empid;

  const sessionId =
    req.params.sessionId ||
    req.query.sessionId ||
    req.query.sesid ||
    req.body?.sessionId ||
    req.body?.Sesid;

  const appId = req.headers["x-rk-appid"] || "";

  req.sapAppId = appId;

  console.log(`🟢 ${req.method} ${req.originalUrl}`);
  console.log(`   x-rk-appid: ${appId || "MISSING"}`);

  if (!employeeId || !sessionId) {
    const missing = [!employeeId && "employeeId", !sessionId && "sessionId"].filter(Boolean).join(", ");
    res.status(400).json({ success: false, message: `Missing required identifiers: ${missing}` });
    return false;
  }

  return true;
};

module.exports = validateSapHeaders;
