//import {useAuth} from "../auth/AuthContaxt.jsx";
import { useAuth } from "../auth/AuthContext";

export default function RoleGate({ allow =[] , children }) {
  const { user } = useAuth();
    if (!user?.role)return null;

return allow.includes(user.role) ? children : null;
}