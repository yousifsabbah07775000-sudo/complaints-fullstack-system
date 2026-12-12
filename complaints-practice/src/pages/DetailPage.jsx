import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
function DetailPage({ complaints, onToggleDone, onDelete }) {
  const { id } = useParams();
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

  return (
    <div className="page" dir="rtl">
      <div className="card item">
        <h1>{complaint.name}</h1>
        <p>{complaint.text}</p>
        <p className="date">{complaint.date}</p>
        <div className="actions">
          <button
            className={`toggle ${complaint.done ? "done" : ""}`}
            onClick={() => onToggleDone(complaint.id)}
          >
            {complaint.done ? "رجّعها" : "اتحلت"}
          </button>
          <button className="del" onClick={() => onDelete(complaint.id)}>
            حذف
          </button>
        </div>
      </div>
      <Link to="/" className="link-btn">
        رجوع للشكاوى
      </Link>
    </div>
  );
}

export default DetailPage;
