import { useLocation, useNavigate } from "react-router-dom";
import { SegmentedTabs } from "../../components/forms/Controls";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

// One card, two tabs (Login | Register), each tab is its own route.
export default function AuthPage() {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const mode = pathname === "/register" ? "register" : "login";
  return (
    <div className="space-y-6">
      <SegmentedTabs label="Authentication" value={mode} onChange={(m) => navigate(`/${m}`, { state, replace: true })} options={[{ value: "login", label: "Login" }, { value: "register", label: "Register" }]} />
      {mode === "login" ? <LoginForm /> : <RegisterForm />}
    </div>
  );
}
