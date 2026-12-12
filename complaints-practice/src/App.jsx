import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import DonePage from "./pages/DonePage";
import { ComplaintsContext } from "./ComplaintsContext";
import axios from "axios";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("all");

  const visible = complaints.filter((c) => {
    if (filter === "all") return true;
    if (filter === "open") return !c.done;
    return c.done;
  });

  useEffect(() => {
    async function getComplaints() {
      try {
        const res = await axios.get("http://localhost:3000/complaints");
        setComplaints(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    getComplaints();
  }, []);

  const addComplaint = async (newComplaintInfo) => {
    try {
      const res = await fetch("http://localhost:3000/complaints", {
        method: "POST",
        body: JSON.stringify({
          name: newComplaintInfo.name,
          text: newComplaintInfo.text,
        }),
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      });

      if (!res.ok) {
        throw new Error("خطأ في إرسال البيانات");
      }

      const newComplaint = await res.json();
      setComplaints([newComplaint, ...complaints]);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteComplaint = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/complaints/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("فشل حذف الشكوي");
      }
      setComplaints(complaints.filter((c) => c.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const toggleDone = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:3000/complaints/${id}`);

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
      }}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              complaints={visible}
              filter={filter}
              onFilterChange={setFilter}
              onAdd={addComplaint}
              onDelete={deleteComplaint}
              onToggleDone={toggleDone}
            />
          }
        />
        <Route
          path="/complaint/:id"
          element={
            <DetailPage
              complaints={complaints}
              onDelete={deleteComplaint}
              onToggleDone={toggleDone}
            />
          }
        />
        <Route
          path="/done"
          element={<DonePage complaints={complaints.filter((c) => c.done)} />}
        />
      </Routes>
    </ComplaintsContext.Provider>
  );
}

export default App;
