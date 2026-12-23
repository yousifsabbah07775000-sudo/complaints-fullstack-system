import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import axios from "axios";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    async function getComplaint() {
      try {
        const res = await axios.get(`http://localhost:3000/complaints/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setComplaint(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setComplaint(null);
        } else if (err.response?.status === 403) {
          setError("غير مسموح لك بعرض هذه الشكوى");
        } else {
          setError("فشل جلب الشكوى من السيرفر");
        }
      } finally {
        setLoading(false);
      }
    }

    getComplaint();
  }, [id, token]);

  const handleToggleDone = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/complaints/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setComplaint(res.data);
    } catch (err) {
      setError("فشل تحديث حالة الشكوى");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/complaints/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/");
    } catch (err) {
      setError("فشل حذف الشكوى");
    }
  };

  if (loading) {
    return (
      <div className="page" dir="rtl">
        <p>جاري تحميل الشكوى...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page" dir="rtl">
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/" className="link-btn">
          رجوع للشكاوى
        </Link>
      </div>
    );
  }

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
        <p className="date">{new Date(c.created_at).toLocaleDateString("ar_EG")}</p>
        <div className="actions">
          {isAdmin && (
            <button
              className={`toggle ${complaint.done ? "done" : ""}`}
              onClick={handleToggleDone}
            >
              {complaint.done ? "رجّعها" : "اتحلت"}
            </button>
          )}
          {canDelete && (
            <button className="del" onClick={handleDelete}>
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