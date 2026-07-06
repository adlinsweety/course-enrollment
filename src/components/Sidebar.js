import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Course Portal</h2>
        <p>Admin Panel</p>
      </div>

      <div className="sidebar-menu">
        <Link to="/">🏠 Dashboard</Link>
        <Link to="/students">👨‍🎓 Students</Link>
        <Link to="/courses">📚 Courses</Link>
        <Link to="/enrollments">📝 Enrollments</Link>
      </div>
    </div>
  );
}

export default Sidebar;