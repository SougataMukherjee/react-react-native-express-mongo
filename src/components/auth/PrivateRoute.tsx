import { Navigate } from "react-router-dom";
import { useAuth } from "@/hook/useAuth";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? children : <Navigate to="/signin" replace />;
};

export default PrivateRoute;
