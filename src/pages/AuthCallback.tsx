import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { setToken } from "@/lib/api";

const AuthCallback = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const token = params.get("token");
    const state = params.get("state");
    if (token) {
      setToken(token);
    }
    const dest = state && state.startsWith("/") ? state : "/";
    navigate(dest, { replace: true });
  }, [search, navigate]);

  return null;
};

export default AuthCallback;
