import React from "react";

function Receipt({
  student,
  course,
  paymentMethod,
  onFinish,
}) {
  const receiptNo = "REC" + Math.floor(Math.random() * 100000);
  const transactionId = "TXN" + Math.floor(Math.random() * 1000000);
  const today = new Date().toLocaleDateString();

  return (
    <div className="receipt-card">

      <h2>Payment Successful</h2>

      <hr />

      <p><strong>Receipt No :</strong> {receiptNo}</p>

      <p><strong>Transaction ID :</strong> {transactionId}</p>

      <p><strong>Date :</strong> {today}</p>

      <br />

      <h3>Student Details</h3>

      <p><strong>Student Name :</strong> {student.name}</p>

      <p><strong>Mobile Number :</strong> {student.mobile}</p>

      <br />

      <h3>Course Details</h3>

      <p><strong>Course :</strong> {course.courseName}</p>

      <p><strong>Duration :</strong> {course.duration}</p>

      <p><strong>Course Fee :</strong> ₹{course.fee}</p>

      <br />

      <h3>Payment Details</h3>

      <p>
        <strong>Payment Method :</strong>{" "}
        {student.paymentMethod || paymentMethod}
      </p>

      {student.paymentMethod === "UPI" && (
        <p>
          <strong>UPI ID :</strong> {student.upiId}
        </p>
      )}

      <p>
        <strong>Status :</strong>{" "}
        <span className="paid-text">PAID</span>
      </p>

      <div className="button-row">
        <button onClick={() => window.print()}>
          Print Receipt
        </button>

        <button onClick={onFinish}>
          Finish
        </button>
      </div>

    </div>
  );
}

export default Receipt;