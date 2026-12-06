import React from "react";
import "./PrimaryButton.css";

const PrimaryButton = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
}) => {
  return (
    <button
      type={type}
      className={`primary-btn ${variant === "secondary" ? "primary-btn--secondary" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
