import { useCallback, useEffect } from "react";
import { useBlocker } from "react-router-dom";

export default function useUnsavedChanges(dirty) {
  const shouldBlock = useCallback(({ currentLocation, nextLocation }) => dirty && currentLocation.pathname !== nextLocation.pathname, [dirty]);
  const blocker = useBlocker(shouldBlock);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  return { blocked: blocker.state === "blocked", stay: () => blocker.reset?.(), leave: () => blocker.proceed?.() };
}
