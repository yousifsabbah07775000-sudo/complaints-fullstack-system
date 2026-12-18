import { useState, useEffect, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import DonePage from "./pages/DonePage";
import LoginPage from "./pages/LoginPage";
import { ComplaintsContext } from "./ComplaintsContext";
import { AuthContext } from "./AuthContext";
import axios from "axios";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const { token, logout } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const params = new URLSearchParams();
  if (filter !== "all") {
    params.append("done", filter);
  }
  params.append("page", page);
  params.append("limit", 5);


  const queryString = params.toString();
  const url = queryString
    ? `http://localhost:3000/complaints?${queryString}`
    : "http://localhost:3000/complaints";

  useEffect(() => {
    setLoading(true);
    setError("");

    if (!token) {
      setComplaints([]);
      setLoading(false);
      return;
    }

    async function getComplaints() {
      try {
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComplaints(res.data);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          logout();
        }
        setError("فشل جلب الشكاوي من السيرفر");
      } finally {
        setLoading(false);
      }
    }
    getComplaints();
  }, [token, filter, page]);

  const addComplaint = async (newComplaintInfo) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/complaints",
        {
          name: newComplaintInfo.name,
          text: newComplaintInfo.text,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setComplaints([res.data, ...complaints]);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteComplaint = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/complaints/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(complaints.filter((c) => c.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const toggleDone = async (id) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/complaints/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setComplaints(complaints.map((c) => (c.id === id ? res.data : c)));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ComplaintsContext.Provider
      value={{
        onDelete: deleteComplaint,
        onToggleDone: toggleDone,
        page: page,
        setPage: setPage,
      }}
    >
      <Routes>
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <LoginPage />}
        />
        <Route
          path="/"
          element={
            token ? (
              <HomePage
                onAdd={addComplaint}
                filter={filter}
                onFilterChange={setFilter}
                loading={loading}
                error={error}
                complaints={visible}
                page={page}
                setPage={setPage}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/complaint/:id"
          element={
            token ? (
              <DetailPage
                complaints={complaints}
                onDelete={deleteComplaint}
                onToggleDone={toggleDone}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/done"
          element={
            token ? (
              <DonePage
                complaints={complaints.filter((c) => c.done)}
                page={page}
                setPage={setPage}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </ComplaintsContext.Provider>
  );
}

export default App;
