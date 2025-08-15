import { useAuth } from "@/hook/useAuth";
import { Seo } from "@/components/Seo";
import "@/style/Dashboard.scss";

const Dashboard = () => {
  const { isAuthenticated } = useAuth();
  console.log(isAuthenticated);
  return (
    <div className="dashboard-container">
      <Seo title="Dashboard" description="Your NanoAcodemics dashboard" />

      <header className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p>Track your learning progress and access your courses</p>
      </header>

      <div className="dashboard-content">
        <section className="stats-section">
          <div className="stat-card">
            <h3>Enrolled Courses</h3>
            <p>5</p>
          </div>
          <div className="stat-card">
            <h3>Completed Courses</h3>
            <p>2</p>
          </div>
          <div className="stat-card">
            <h3>Learning Hours</h3>
            <p>45</p>
          </div>
        </section>

        <section className="courses-section">
          <h2>Your Courses</h2>
          <div className="course-list">
            {/* Map through user's courses here */}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
