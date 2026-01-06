import type React from "react";
import "./typography.scss";

export type TypographyProps = {
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div";
  children: React.ReactNode;
  className?: string;
  lineClamp?: number;
};

const Typography: React.FC<TypographyProps> = ({
  variant = "div",
  children,
  className = "",
  lineClamp = 2,
}) => {
  switch (variant) {
    case "h1":
      return (
        <h1
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h1>
      );
    case "h2":
      return (
        <h2
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h3>
      );
    case "h4":
      return (
        <h4
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h4>
      );
    case "h5":
      return (
        <h5
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h5>
      );
    case "h6":
      return (
        <h6
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </h6>
      );
    case "p":
      return (
        <p
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </p>
      );
    default:
      return (
        <div
          className={`typography ${className}`}
          style={lineClamp ? { WebkitLineClamp: lineClamp } : undefined}
        >
          {children}
        </div>
      );
  }
};

export default Typography;
