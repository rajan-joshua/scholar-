import { useEffect, useState } from "react";
import api from "../services/api";

// Quick hook to verify frontend -> backend -> MongoDB connectivity
const useHealthCheck = () => {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    api
      .get("/health")
      .then(() => setStatus("connected"))
      .catch(() => setStatus("error"));
  }, []);

  return status;
};

export default useHealthCheck;
