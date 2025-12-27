import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>

      <div className="card">
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>

      <div className="card">
        <h3>My Courses</h3>
        {user.courses.map((course, i) => (
          <div key={i} className="course">
            <p>{course.title}</p>
            <progress value={course.progress} max="100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
