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

  console.log(`[Request Headers] ${req.method} ${req.originalUrl}`, req.headers);

  if (!employeeId || !sessionId) {
    const missing = [!employeeId && "employeeId", !sessionId && "sessionId"].filter(Boolean).join(", ");
    res.status(400).json({ success: false, message: `Missing required identifiers: ${missing}` });
    return false;
  }

  return true;
};

module.exports = validateSapHeaders;
