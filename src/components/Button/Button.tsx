import styles from "./Button.module.css";

interface buttonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "default" | "small" | "medium" | "large";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "default",
  onClick,
  className = "",
}: buttonProps) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={classes} target="_blank">
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
