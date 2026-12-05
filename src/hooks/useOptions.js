import { useContext } from "react";
import { OptionsContext } from "../contexts/OptionsContext";

export function useOptions() {
  const ctx = useContext(OptionsContext);
  if (!ctx) throw new Error("useOptions must be used inside <OptionsProvider>");
  return ctx;
}
export default useOptions;
