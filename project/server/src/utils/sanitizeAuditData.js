const SENSITIVE_KEYS = ["password", "confirmPassword", "token", "authorization"];

const sanitizeValue = (value) => {
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (value && typeof value === "object") {
    return Object.entries(value).reduce((cleanedObject, [key, nestedValue]) => {
      if (SENSITIVE_KEYS.includes(key)) {
        cleanedObject[key] = "[REDACTED]";
      } else {
        cleanedObject[key] = sanitizeValue(nestedValue);
      }

      return cleanedObject;
    }, {});
  }

  return value;
};

const sanitizeAuditData = (req) => ({
  params: sanitizeValue(req.params || {}),
  query: sanitizeValue(req.query || {}),
  body: sanitizeValue(req.body || {})
});

export default sanitizeAuditData;
