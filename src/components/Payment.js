import React, { useState } from "react";

function Payment({ student, course, onPay, onCancel }) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");

  const handlePayment = () => {
    if (paymentMethod === "UPI" && upiId.trim() === "") {
      alert("Please enter your UPI ID");
      return;
    }

    onPay({
      ...student,
      paymentMethod,
      upiId
    });
  };

  return (
    <div className="form-card">
      <h2>Course Payment</h2>

      <div className="course-details">
        <p><strong>Student :</strong> {student.name}</p>
        <p><strong>Email :</strong> {student.email}</p>
        <p><strong>Phone :</strong> {student.phone}</p>

        <hr style={{ margin: "15px 0" }} />

        <p><strong>Course :</strong> {course.courseName}</p>
        <p><strong>Duration :</strong> {course.duration}</p>
        <p><strong>Amount :</strong> ₹{course.fee}</p>
      </div>

      <br />

      <label style={{ color: "white" }}>
        <strong>Select Payment Method</strong>
      </label>

      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option value="UPI">UPI</option>
        <option value="Debit Card">Debit Card</option>
        <option value="Credit Card">Credit Card</option>
        <option value="Net Banking">Net Banking</option>
      </select>

      {paymentMethod === "UPI" && (
        <input
          type="text"
          placeholder="Enter UPI ID (example@oksbi)"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />
      )}

      <div className="button-row">
        <button onClick={handlePayment}>
          Confirm Payment
        </button>

        <button onClick={onCancel}>
          Back
        </button>
      </div>
    </div>
  );
}

export default Payment;