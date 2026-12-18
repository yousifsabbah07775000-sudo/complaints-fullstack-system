import { useContext, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import axios from "axios";

function DetailPage({ onToggleDone, onDelete }) {
  const { id } = useParams();
  const { token, user } = useContext(AuthContext);
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getComplaint() {
      try {
        const res = await axios.get(`http://localhost:3000/complaints/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComplaint(res.data);
      } catch (err) {
        setError("فشل جلب الشكوي من السيرفر");
      } finally {
        setLoading(false);
      }
    }
    getComplaint();
  }, [id, token]);

  if (loading)
    return (
      <div className="page" dir="rtl">
        <p>جاري تحميل الشكوى...</p>
      </div>
    );
  if (error)
    return (
      <div className="page" dir="rtl">
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  if (!complaint) {
    return (
      <div className="page" dir="rtl">
        <p>الشكوى دي مش موجودة</p>
        <Link to="/" className="link-btn">
          رجوع للشكاوى
        </Link>
      </div>
    );
  }

  const isAdmin = user?.role === "admin";
  const canDelete = isAdmin || complaint.user_id === user?.id;

  return (
    <div className="page" dir="rtl">
      <div className="card item">
        <h1>{complaint.name}</h1>
        <p>{complaint.text}</p>
        <p className="date">{complaint.date}</p>
        <div className="actions">
          {isAdmin && (
            <button
              className={`toggle ${complaint.done ? "done" : ""}`}
              onClick={() => onToggleDone(complaint.id)}
            >
              {complaint.done ? "رجّعها" : "اتحلت"}
            </button>
          )}
          {canDelete && (
            <button className="del" onClick={() => onDelete(complaint.id)}>
              حذف
            </button>
          )}
        </div>
      </div>

      <Link to="/" className="link-btn">
        رجوع للشكاوى
      </Link>
    </div>
  );
}

export default DetailPage;
