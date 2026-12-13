import { Link } from "react-router-dom";
import Icon from "../icons/Icon";

const variants = {
  primary: "bg-indigo text-white shadow-soft hover:bg-indigo-dark",
  outline: "border border-[#c9d2f2] bg-white text-indigo hover:bg-mist",
  white: "bg-white text-indigo shadow-soft hover:bg-mist",
  sand: "bg-sand-soft text-sand-ink hover:brightness-95",
  ghost: "text-indigo hover:bg-mist",
  danger: "border border-red-200 bg-white text-red-600 hover:bg-red-50",
};
const sizes = { sm: "min-h-[36px] px-4 text-[13px]", md: "min-h-[44px] px-5 text-sm", lg: "min-h-[56px] px-7 text-base" };

// <Button to="/x"> renders a router Link, otherwise a <button>.
export default function Button({ variant = "primary", size = "md", to, icon, iconRight, loading = false, className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[.98] disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;
  const body = (<>{loading ? <Icon name="refresh" className="h-4 w-4 animate-spin" /> : icon && <Icon name={icon} className="h-4 w-4" />}{children}{iconRight && <Icon name={iconRight} className="h-4 w-4" />}</>);
  if (to) return <Link to={to} className={cls} {...rest}>{body}</Link>;
  return <button type="button" className={cls} disabled={loading || rest.disabled} {...rest}>{body}</button>;
}
