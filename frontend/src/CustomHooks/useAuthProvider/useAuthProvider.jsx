import { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";

function useAuthenticator() {
  const getToken = () => {
    const tokenString = localStorage.getItem("appCertificate");
    if (!tokenString || tokenString === "null") return null;
    return tokenString;
  };

  const decodeToken = (token) => {
    if (!token) return null;
    try {
      return jwtDecode(token);
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  };

  const checkExp = (exp) => {
    const currentTime = new Date().getTime() / 1000;
    return exp > currentTime ? true : false;
  };

  const [token, setToken] = useState(getToken());
  const [decode, setDecode] = useState(() => decodeToken(token));
  const [authenticated, setAuthenticated] = useState(() => checkExp(decode?.exp));
  const [firstName, setFirstName] = useState(() => decode?.first_name || "");
  const [lastName, setLastName] = useState(() => decode?.last_name || "");
  const [userId, setUserId] = useState(() => decode?.user_id || "");
  const [userEmail, setUserEmail] = useState(() => decode?.user_email || "");
  const [userRole, setUserRole] = useState(() => decode?.role || "");

  useEffect(() => {
    const current = getToken();
    setToken(current);
    const d = decodeToken(current);
    setDecode(d);
    if (d && checkExp(d.exp)) {
      setAuthenticated(true);
      setFirstName(d.first_name || "");
      setLastName(d.last_name || "");
      setUserId(d.user_id || "");
      setUserEmail(d.user_email || "");
      setUserRole(d.role || "");
    } else {
      setAuthenticated(false);
      setFirstName("");
      setLastName("");
      setUserId("");
      setUserEmail("");
      setUserRole("");
    }
  }, [token]);
  return {
    token,
    authenticated,
    firstName,
    lastName,
    userId,
    userRole,
    setAuthenticated,
    setToken,
  };
}
export default useAuthenticator;
