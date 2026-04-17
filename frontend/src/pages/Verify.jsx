import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Verify() {
  const { token } = useParams();
  const [msg, setMsg] = useState("Verifying...");

  useEffect(() => {
    axios
      .get(`https://backend2-f845.onrender.com/api/auth/verify/${token}`)
      .then((res) => setMsg(res.data.message))
      .catch(() => setMsg("Invalid or expired token"));
  }, [token]);

  return <div className="text-center mt-10">{msg}</div>;
}