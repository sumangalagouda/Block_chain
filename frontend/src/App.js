import { useContext } from "react";
import "./App.css";
import { Navigate, Outlet } from "react-router-dom";
import Signup from "./pages/SignUp/SignUp";
import UserPage from "./pages/UserPage/UserPage";
import School from "./pages/School/School";
import { AuthContext } from "./CustomHooks/Context/AuthProvider";
import SignUpSchoolPage from "./pages/SignUpSchoolPage/SignUpSchoolPage";
import Admin from "./pages/Admin/Admin";
import VerifyCertificate from "./pages/VerifyCertificate/VerifyCertificate";
import AdminSignup from "./pages/AdminSignup/AdminSignup";
// import RequireAuth from "./components/RequireAuth/RequireAuth";
// import Unauthorized from "./components/Unauthorized/Unauthorized";

const ProtectedRoute = ({
  component: Component,
  isAuthenticated,
  userRole,
  allowedRoles,
  ...rest
}) => {
  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/" />;
  }

  return <Component {...rest} />;
};

const UserPageWrapper = () => {
  const { authenticated, userRole } = useContext(AuthContext);

  return (
    <ProtectedRoute
      isAuthenticated={authenticated}
      userRole={userRole}
      allowedRoles={["user"]}
      component={UserPage}
    />
  );
};

const SchoolWrapper = () => {
  const { authenticated, userRole } = useContext(AuthContext);
  return (
    <ProtectedRoute
      isAuthenticated={authenticated}
      userRole={userRole}
      allowedRoles={["school"]}
      component={School}
    />
  );
};

const AdminWrapper = () => {
  const { authenticated, userRole } = useContext(AuthContext);

  return (
    <ProtectedRoute
      isAuthenticated={authenticated}
      userRole={userRole}
      allowedRoles={["admin"]}
      component={Admin}
    />
  );
};

function App() {
  return (
    <div className="App">
      <Outlet />
    </div>
  );
}

export { ProtectedRoute, UserPageWrapper, SchoolWrapper, AdminWrapper };
export default App;
