import React, { useEffect, useState } from "react";
import axios from "axios";
import Receipt from "./Receipt";

function AvailableCourses() {
  const [courses, setCourses] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState(null);

  const [studentName, setStudentName] = useState("");
  const [mobile, setMobile] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");

  const [studentData, setStudentData] = useState({});

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5288/api/Course");
      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const openEnrollForm = (course) => {
    setSelectedCourse(course);

    setStudentName(localStorage.getItem("username") || "");
    setMobile("");
    setPaymentMethod("UPI");
    setUpiId("");

    setShowForm(true);
  };

  const confirmEnrollment = async () => {
    if (!studentName || !mobile) {
      alert("Please fill all details.");
      return;
    }

    if (paymentMethod === "UPI" && upiId.trim() === "") {
      alert("Please enter your UPI ID.");
      return;
    }

    const userId = Number(localStorage.getItem("userId"));

    if (!userId) {
      alert("Please login again.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5288/api/UserEnrollment/enroll",
        {
          userId: userId,
          courseId: selectedCourse.courseId,
        }
      );

      setStudentData({
        name: studentName,
        mobile: mobile,
        paymentMethod: paymentMethod,
        upiId: upiId,
      });

      setShowForm(false);
      setShowReceipt(true);
    } catch (error) {
      alert(error.response?.data || "Enrollment Failed");
    }
  };

  if (showReceipt) {
    return (
      <Receipt
        student={studentData}
        course={selectedCourse}
        paymentMethod={paymentMethod}
        onFinish={() => {
          setShowReceipt(false);
          setStudentName("");
          setMobile("");
          setPaymentMethod("UPI");
          setUpiId("");
          fetchCourses();
        }}
      />
    );
  }

  return (
    <div className="page-card">
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>
        Available Courses
      </h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Course Name</th>
            <th>Duration</th>
            <th>Fee</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.courseId}>
              <td>{course.courseId}</td>
              <td>{course.courseName}</td>
              <td>{course.duration}</td>
              <td>₹ {course.fee}</td>

              <td>
                <button onClick={() => openEnrollForm(course)}>
                  Enroll
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="popup-overlay">
          <div className="popup-card">

            <h2>Course Enrollment</h2>

            <p>
              <strong>Course :</strong> {selectedCourse.courseName}
            </p>

            <p>
              <strong>Course Fee :</strong> ₹ {selectedCourse.fee}
            </p>

            <input
              type="text"
              placeholder="Student Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="UPI">UPI</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Cash">Cash</option>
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
              <button onClick={confirmEnrollment}>
                Confirm Payment
              </button>

              <button onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default AvailableCourses;