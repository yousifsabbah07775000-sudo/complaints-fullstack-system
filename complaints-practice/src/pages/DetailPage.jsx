import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";

function DetailPage({ complaints, onToggleDone, onDelete }) {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const complaint = complaints.find((c) => c.id === Number(id));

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