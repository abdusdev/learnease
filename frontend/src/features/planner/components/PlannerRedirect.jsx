import { Navigate, useLocation } from "react-router-dom";
import { plannerPath } from "../lib/plannerNavigation.js";

export default function PlannerRedirect({ tab }) {
  const { search, hash } = useLocation();
  return <Navigate to={plannerPath(tab, search, hash)} replace />;
}
