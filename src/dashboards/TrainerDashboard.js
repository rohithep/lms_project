import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const TrainerDashboard = () => {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  return (
    <div className="dashboard">
      <h2>Trainer Dashboard</h2>

      <div className="card">
        <p><b>Name:</b> {user.name}</p>
      </div>

      <div className="card">
        <h3>Courses Handling</h3>
        <ul>
          {user.courses.map((course, i) => (
            <li key={i}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TrainerDashboard;
