import React, { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState(null);
  const [courseName, setCourseName] = useState("");
  const [duration, setDuration] = useState("");
  const [fee, setFee] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    axios
      .get("http://localhost:5288/api/Course")
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err));
  };

  const clearForm = () => {
    setCourseId(null);
    setCourseName("");
    setDuration("");
    setFee("");
    setIsEditing(false);
  };

  const addCourse = () => {
    if (!courseName || !duration || !fee) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5288/api/Course", {
        courseName,
        duration,
        fee,
      })
      .then(() => {
        alert("Course Added Successfully");
        fetchCourses();
        clearForm();
      })
      .catch((err) => {
        console.log(err);
        alert("Failed to add course");
      });
  };

  const updateCourse = () => {
    axios
      .put("http://localhost:5288/api/Course", {
        courseId,
        courseName,
        duration,
        fee,
      })
      .then(() => {
        alert("Course Updated Successfully");
        fetchCourses();
        clearForm();
      })
      .catch((err) => {
        console.log(err);
        alert("Update Failed");
      });
  };

  const deleteCourse = (id) => {
    if (!window.confirm("Delete this course?")) return;

    axios
      .delete(`http://localhost:5288/api/Course/${id}`)
      .then(() => {
        alert("Course Deleted");
        fetchCourses();
      })
      .catch((err) => {
        console.log(err);
        alert("Delete Failed");
      });
  };

  const editCourse = (course) => {
    setCourseId(course.courseId);
    setCourseName(course.courseName);
    setDuration(course.duration);
    setFee(course.fee);
    setIsEditing(true);
  };

  return (
    <div className="page-card">
      <h2 className="page-title">Courses</h2>

      <div className="form-group">
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <input
          type="number"
          placeholder="Fee"
          value={fee}
          onChange={(e) => setFee(e.target.value)}
        />

        {isEditing ? (
          <button className="main-btn" onClick={updateCourse}>
            Update
          </button>
        ) : (
          <button className="main-btn" onClick={addCourse}>
            Add
          </button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Course Name</th>
            <th>Duration</th>
            <th>Fee</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((c) => (
            <tr key={c.courseId}>
              <td>{c.courseId}</td>
              <td>{c.courseName}</td>
              <td>{c.duration}</td>
              <td>{c.fee}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => editCourse(c)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteCourse(c.courseId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Courses;