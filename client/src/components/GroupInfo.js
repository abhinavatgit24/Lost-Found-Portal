import React from "react";

const GroupInfo = () => {
  const groupInfoStyle = {
    background: 'linear-gradient(135deg, rgba(30, 45, 47, 0.05) 0%, rgba(44, 65, 71, 0.05) 100%)',
    padding: "20px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "100%",
    marginTop: "auto",
    marginLeft: 0,
    marginRight: 0,
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(30, 45, 47, 0.1)",
    position: "relative",
    left: "50%",
    transform: "translateX(-50%)",
  };

  const taglineStyle = {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "12px",
    background: 'linear-gradient(135deg, #1E2D2F 0%, #2C4147 100%)',
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textAlign: "center",
  };

  const copyrightStyle = {
    fontSize: "21px",
    color: "#2C4147",
    opacity: "0.8",
    textAlign: "center",
    letterSpacing: "0.5px",
  };

  return (
    <div style={groupInfoStyle}>
      <h2 style={taglineStyle}>Made by NIETians for NIETians</h2>
      <p style={copyrightStyle}>© 2025 All Rights Reserved</p>
    </div>
  );
};

export default GroupInfo;
