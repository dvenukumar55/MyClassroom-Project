// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";
// import { useAuth } from "../context/AuthContext";
// import "../assets/Dashboard.css";

// const Dashboard = () => {
//   const { user, logout } = useAuth();
//   const [announcements, setAnnouncements] = useState([]);
//   const [studyMaterials, setStudyMaterials] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState("announcements");
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!user) {
//       navigate("/login");
//       return;
//     }
//     fetchData();
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       const [annRes, matRes] = await Promise.all([
//         api.get("/api/announcements"),
//         api.get("/api/files"),
//       ]);
//       setAnnouncements(annRes.data);
//       setStudyMaterials(matRes.data);
//     } catch (err) {
//       console.error("Failed to fetch data:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteAnnouncement = async (id) => {
//     if (!window.confirm("Delete this announcement?")) return;
//     try {
//       await api.delete(`/api/announcements/${id}`);
//       fetchData();
//     } catch (err) {
//       alert("Failed to delete announcement");
//     }
//   };

//   const handleDeleteFile = async (id) => {
//     if (!window.confirm("Delete this file?")) return;
//     try {
//       await api.delete(`/api/files/${id}`);
//       fetchData();
//     } catch (err) {
//       alert("Failed to delete file");
//     }
//   };

//   if (loading) {
//     return <div className="dashboard-loading">Loading dashboard...</div>;
//   }

//   return (
//     <div className="dashboard-layout">
//       <aside className="sidebar">
//         <div className="sidebar-header">
//           <div className="sidebar-brand">
//             <div className="sidebar-logo">MC</div>
//             <span>MyClassroom</span>
//           </div>
          
//           <p className="sidebar-label">MENU</p>
          
//           <button
//             className={`sidebar-link ${activeTab === "announcements" ? "active" : ""}`}
//             onClick={() => setActiveTab("announcements")}
//           >
//             <span>📢</span> Announcements
//           </button>
          
//           <button
//             className={`sidebar-link ${activeTab === "study-materials" ? "active" : ""}`}
//             onClick={() => setActiveTab("study-materials")}
//           >
//             <span>📚</span> Study Materials
//           </button>
          
//           <div className="sidebar-bottom">
//             <div className="sidebar-user">
//               <div className="user-avatar">
//                 {user?.role === "faculty" ? "F" : "S"}
//               </div>
//               <div>
//                 <strong>{user?.name || user?.role}</strong>
//                 <small>{user?.role}</small>
//               </div>
//             </div>
//             <button className="sidebar-logout" onClick={handleLogout}>
//               ↪ Logout
//             </button>
//           </div>
//         </div>
//       </aside>

//       <div className="dashboard-main">
//         <header className="topbar">
//           <div>
//             <h1>MyClassroom</h1>
//             <p>Your classroom, connected.</p>
//           </div>
//         </header>

//         <main className="dashboard-content">
//           <section className="welcome-section">
//             <div>
//               <span className="welcome-tag">MY CLASSROOM PORTAL</span>
//               <h2>Welcome to MyClassroom! 👋</h2>
//               <p>Stay updated with announcements and learning materials.</p>
//             </div>
//           </section>

//           <section className="stats-grid">
//             <div className="stat-card">
//               <div className="stat-icon purple">📢</div>
//               <div>
//                 <span>Total Announcements</span>
//                 <h3>{announcements.length}</h3>
//               </div>
//             </div>

//             <div className="stat-card">
//               <div className="stat-icon blue">📚</div>
//               <div>
//                 <span>Study Materials</span>
//                 <h3>{studyMaterials.length}</h3>
//               </div>
//             </div>
//           </section>
//         </main>
//       </div>
//     </div>
//   );
// };

// const AddAnnouncementForm = ({ onAnnouncementAdded }) => {
//   const [showForm, setShowForm] = useState(false);
//   const [subject, setSubject] = useState("");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await api.post("/api/announcements", { subject, description });
//       setSubject("");
//       setDescription("");
//       setShowForm(false);
//       onAnnouncementAdded();
//     } catch (err) {
//       alert("Failed to add announcement");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-form-container">
//       <button className="add-btn" onClick={() => setShowForm(!showForm)}>
//         {showForm ? "Cancel" : "Add Announcement"}
//       </button>
      
//       {showForm && (
//         <form onSubmit={handleSubmit} className="announcement-form">
//           <input
//             type="text"
//             placeholder="Subject"
//             value={subject}
//             onChange={(e) => setSubject(e.target.value)}
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//             rows="4"
//           />
//           <button type="submit" disabled={loading} className="submit-btn">
//             {loading ? "Adding..." : "Post Announcement"}
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// const AddFileForm = ({ onFileAdded }) => {
//   const [showForm, setShowForm] = useState(false);
//   const [subject, setSubject] = useState("");
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!file) return alert("Please select a file");
//     setLoading(true);
    
//     const formData = new FormData();
//     formData.append("subject", subject);
//     formData.append("file", file);
    
//     try {
//       await api.post("/api/files", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setSubject("");
//       setFile(null);
//       setShowForm(false);
//       onFileAdded();
//     } catch (err) {
//       alert("Failed to upload file");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-form-container">
//       <button className="add-btn" onClick={() => setShowForm(!showForm)}>
//         {showForm ? "Cancel" : "Upload File"}
//       </button>
      
//       {showForm && (
//         <form onSubmit={handleSubmit} className="file-form">
//           <input
//             type="text"
//             placeholder="Subject"
//             value={subject}
//             onChange={(e) => setSubject(e.target.value)}
//             required
//           />
//           <input
//             type="file"
//             onChange={(e) => setFile(e.target.files[0])}
//             required
//           />
//           <button type="submit" disabled={loading} className="submit-btn">
//             {loading ? "Uploading..." : "Upload File"}
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default Dashboard;


import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../assets/Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [announcements, setAnnouncements] = useState([]);
  const [studyMaterials, setStudyMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("announcements");

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  // Fetch announcements and study materials
  const fetchData = useCallback(async () => {
    try {
      const [annRes, matRes] = await Promise.all([
        api.get("/api/announcements"),
        api.get("/api/files"),
      ]);

      setAnnouncements(annRes.data);
      setStudyMaterials(matRes.data);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    fetchData();
  }, [user, navigate, fetchData]);

  // Delete announcement
  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;

    try {
      await api.delete(`/api/announcements/${id}`);
      await fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete announcement");
    }
  };

  // Delete study material
  const handleDeleteFile = async (id) => {
    if (!window.confirm("Delete this file?")) return;

    try {
      await api.delete(`/api/files/${id}`);
      await fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete file");
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading dashboard...
      </div>
    );
  }

  const isFaculty = user?.role === "faculty";

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo">MC</div>
            <span>MyClassroom</span>
          </div>

          <p className="sidebar-label">MENU</p>

          <button
            className={`sidebar-link ${
              activeTab === "announcements" ? "active" : ""
            }`}
            onClick={() => setActiveTab("announcements")}
          >
            <span>📢</span>
            Announcements
          </button>

          <button
            className={`sidebar-link ${
              activeTab === "study-materials" ? "active" : ""
            }`}
            onClick={() => setActiveTab("study-materials")}
          >
            <span>📚</span>
            Study Materials
          </button>
        </div>

        {/* Sidebar profile and logout */}
        <div className="sidebar-bottom">

          <div className="sidebar-user">
            <div className="user-avatar">
              {isFaculty ? "F" : "S"}
            </div>

            <div>
              <strong>
                {user?.name ||
                  user?.rollNo ||
                  user?.email ||
                  "User"}
              </strong>
              <small>
                {user?.role}
              </small>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>

        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="dashboard-main">

        {/* Topbar */}
        <header className="topbar">
          <div>
            <h1>MyClassroom</h1>
            <p>Your classroom, connected.</p>
          </div>
        </header>

        <main className="dashboard-content">

          {/* Welcome section */}
          <section className="welcome-section">
            <div>
              <span className="welcome-tag">
                MY CLASSROOM PORTAL
              </span>

              <h2>
                Welcome to MyClassroom!
              </h2>

              <p>
                Stay updated with announcements and learning materials.
              </p>
            </div>
          </section>

          {/* Statistics */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon purple">📢</div>

              <div>
                <span>Total Announcements</span>
                <h3>{announcements.length}</h3>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">📚</div>

              <div>
                <span>Study Materials</span>
                <h3>{studyMaterials.length}</h3>
              </div>
            </div>

          </section>

          {/* Content section */}
          <section className="dashboard-section">

            <div className="section-header">
              <div>
                <h2>
                  {activeTab === "announcements"
                    ? "Announcements"
                    : "Study Materials"}
                </h2>

                <p>
                  {activeTab === "announcements"
                    ? "Latest classroom updates"
                    : "Access your learning resources"}
                </p>
              </div>

              {isFaculty && (
                activeTab === "announcements" ? (
                  <AddAnnouncementForm
                    onAnnouncementAdded={fetchData}
                  />
                ) : (
                  <AddFileForm
                    onFileAdded={fetchData}
                  />
                )
              )}
            </div>

            {/* Announcements */}
            {activeTab === "announcements" && (
              <div className="content-list">

                {announcements.length === 0 ? (
                  <div className="empty-state">
                    <span>📢</span>
                    <h3>No announcements yet</h3>
                    <p>New classroom announcements will appear here.</p>
                  </div>
                ) : (
                  announcements.map((item) => (
                    <div className="content-card" key={item._id}>
                      <div className="content-card-header">
                        <h3>{item.subject}</h3>

                        {isFaculty && (
                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDeleteAnnouncement(item._id)
                            }
                          >
                            Delete
                          </button>
                        )}
                      </div>

                      <p>{item.description}</p>

                      <small>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleString()
                          : ""}
                      </small>
                    </div>
                  ))
                )}

              </div>
            )}

            {/* Study materials */}
            {activeTab === "study-materials" && (
              <div className="content-list">

                {studyMaterials.length === 0 ? (
                  <div className="empty-state">
                    <span>📚</span>
                    <h3>No study materials available</h3>
                    <p>Uploaded learning resources will appear here.</p>
                  </div>
                ) : (
                  studyMaterials.map((item) => (
                    <div className="content-card" key={item._id}>

                      <div className="content-card-header">
                        <h3>{item.subject}</h3>

                        {isFaculty && (
                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDeleteFile(item._id)
                            }
                          >
                            Delete
                          </button>
                        )}
                      </div>

                      <p>{item.filename}</p>

                      <a
                        href={`http://localhost:5000/${item.filepath.replace(/\\/g, "/")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="download-link"
                      >
                        View / Download
                      </a>

                    </div>
                  ))
                )}

              </div>
            )}

          </section>

        </main>
      </div>
    </div>
  );
};


// Add Announcement Form
const AddAnnouncementForm = ({ onAnnouncementAdded }) => {
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/api/announcements", {
        subject,
        description,
      });

      setSubject("");
      setDescription("");
      setShowForm(false);

      await onAnnouncementAdded();

    } catch (err) {
      console.error(err);
      alert("Failed to add announcement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-form-container">

      <button
        className="add-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Cancel" : "Add Announcement"}
      </button>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="announcement-form"
        >

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="4"
          />

          <button
            type="submit"
            disabled={loading}
            className="submit-btn"
          >
            {loading ? "Adding..." : "Post Announcement"}
          </button>

        </form>
      )}
    </div>
  );
};


// Add Study Material Form
const AddFileForm = ({ onFileAdded }) => {
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("subject", subject);
    formData.append("file", file);

    try {
      await api.post("/api/files", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSubject("");
      setFile(null);
      setShowForm(false);

      await onFileAdded();

    } catch (err) {
      console.error(err);
      alert("Failed to upload file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-form-container">

      <button
        className="add-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Cancel" : "Upload File"}
      </button>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="file-form"
        >

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="submit-btn"
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>

        </form>
      )}
    </div>
  );
};

export default Dashboard;
