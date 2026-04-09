import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/axios.js";

const RouteAuditTracker = () => {
  const location = useLocation();

  useEffect(() => {
    api
      .post(
        "/audit-logs/page-visit",
        {
          url: location.pathname,
          buttonClicked: "ROUTE_CHANGE"
        },
        {
          headers: {
            "x-button-clicked": "ROUTE_CHANGE"
          }
        }
      )
      .catch(() => {
        // This request is best-effort only.
      });
  }, [location.pathname]);

  return null;
};

export default RouteAuditTracker;
