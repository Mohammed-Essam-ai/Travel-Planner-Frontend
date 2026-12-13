import { useState } from "react";
import Icon from "../icons/Icon";

const base = "h-12 w-full rounded-full border bg-mist text-[15px] text-ink outline-none transition placeholder:text-[#8793bd] focus:border-nile focus:bg-white focus:ring-2 focus:ring-nile/30 disabled:opacity-60";

// Rounded input with an optional leading icon. type="password" gets a show/hide toggle.
export default function TextInput({ icon, type = "text", invalid = false, className = "", ...rest }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="relative">
      {icon && <Icon name={icon} className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5d6b9c]" />}
      <input type={isPassword && show ? "text" : type} aria-invalid={invalid || undefined}
        className={`${base} ${icon ? "pl-11" : "pl-5"} ${isPassword ? "pr-12" : "pr-5"} ${invalid ? "border-red-400" : "border-line"} ${className}`} {...rest} />
      {isPassword && (
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#5d6b9c] hover:bg-chip">
          <Icon name={show ? "eye-off" : "eye"} className="h-[18px] w-[18px]" />
        </button>
      )}
    </div>
  );
}

export function TextArea({ invalid = false, className = "", ...rest }) {
  return <textarea className={`w-full rounded-2xl border bg-mist px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-[#8793bd] focus:border-nile focus:bg-white focus:ring-2 focus:ring-nile/30 ${invalid ? "border-red-400" : "border-line"} ${className}`} {...rest} />;
}
