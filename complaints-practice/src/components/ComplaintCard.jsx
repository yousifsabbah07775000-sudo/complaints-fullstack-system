import { Link } from "react-router-dom";
import { useContext } from "react";
import { ComplaintsContext } from "../ComplaintsContext";

function ComplaintCard({ complaint }) {
  const { onDelete, onToggleDone } = useContext(ComplaintsContext);

  return (
    <div className={`card item${complaint.done ? " done" : ""}`}>
      <div className="item-head">
        <Link to={`/complaint/${complaint.id}`} className="link-btn">
          <strong>{complaint.name}</strong>
        </Link>
        <span className="date">{complaint.date}</span>
      </div>
      <p>{complaint.text}</p>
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
  );
}

export default ComplaintCard;
