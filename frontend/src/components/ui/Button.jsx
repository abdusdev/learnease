import { Link } from "react-router-dom";

const variants = {
  primary: "bg-primary text-white hover:bg-blue-700",
  secondary: "border border-outline bg-surface text-white hover:bg-slate-700",
  danger: "bg-danger text-white hover:bg-red-800",
};

export default function Button({ variant = "primary", to, className = "", children, type = "button", ...props }) {
  const classes = `inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control px-4 py-2 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
  return to ? <Link to={to} className={classes} {...props}>{children}</Link>
    : <button type={type} className={classes} {...props}>{children}</button>;
}
