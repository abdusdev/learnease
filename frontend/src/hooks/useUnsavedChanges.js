import { useCallback, useEffect } from "react";
import { useBlocker } from "react-router-dom";

export default function useUnsavedChanges(dirty, { includeHash = false } = {}) {
  const shouldBlock = useCallback(({ currentLocation, nextLocation }) => dirty && (currentLocation.pathname !== nextLocation.pathname || (includeHash && currentLocation.hash !== nextLocation.hash)), [dirty, includeHash]);
  const blocker = useBlocker(shouldBlock);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  return { blocked: blocker.state === "blocked", stay: () => blocker.reset?.(), leave: () => blocker.proceed?.() };
}
