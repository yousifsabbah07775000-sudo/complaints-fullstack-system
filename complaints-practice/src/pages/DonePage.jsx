import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

function DonePage() {
  const { token } = useContext(AuthContext);
  const [donePage, setDonePage] = useState(1);
  const [complaints, setComplaints] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    async function getComplaints() {
      try {
        const res = await axios.get(
          `http://localhost:3000/complaints?done=true&page=${donePage}&limit=5`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        setComplaints(res.data.complaints);
        setTotal(res.data.total);
      } catch (err) {
        setError("فشل جلب الشكاوى من السيرفر");
      } finally {
        setLoading(false);
      }
    }

    getComplaints();
  }, [token, donePage]);

  return (
    <div className="page" dir="rtl">
      <h2>الشكاوي اللي اتحلت</h2>

      {loading ? (
        <p>جاري تحميل الشكاوى...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : complaints.length === 0 ? (
        <div className="card empty">
          <p>مفيش شكاوى اتحلت لسه</p>
        </div>
      ) : (
        complaints.map((c) => (
          <div className="card item" key={c.id}>
            <strong>{c.name}</strong>
            <p>{c.text}</p>
            <span className="date">{new Date(c.created_at).toLocaleDateString("ar_EG")}</span>
          </div>
        ))
      )}

      <div>
        <button
          disabled={donePage === 1 || loading}
          onClick={() => setDonePage((p) => p - 1)}
        >
          السابق
        </button>

        <span>صفحة {donePage}</span>

        <button
          disabled={page * 5 >= total}
          onClick={() => setDonePage((p) => p + 1)}
        >
          التالي
        </button>
      </div>

      <Link to="/" className="link-btn">
        رجوع للشكاوى
      </Link>
    </div>
  );
}

export default DonePage;
