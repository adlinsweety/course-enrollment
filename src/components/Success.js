import React from "react";

function Success({ onViewReceipt }) {
  return (
    <div className="success-card">

      <div className="success-icon">
        ✓
      </div>

      <h2>Enrollment Successful</h2>

      <p>
        Your payment has been completed successfully.
      </p>

      <button onClick={onViewReceipt}>
        View Receipt
      </button>

    </div>
  );
}

export default Success;