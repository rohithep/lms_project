import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      <div className="card">
        <h3>System Reports</h3>
        <ul>
          <li>Total Students: {user.totalStudents}</li>
          <li>Total Trainers: {user.totalTrainers}</li>
          <li>Total Courses: {user.totalCourses}</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
