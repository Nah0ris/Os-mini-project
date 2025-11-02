import React from "react";
import "./auth.css";

function Success() {
  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">
          ✓
        </div>
        <h2 className="success-title">Login Successful!</h2>
        <p className="success-message">
          You have successfully logged into your account. Welcome back!
        </p>
      </div>
    </div>
  );
}

export default Success;
