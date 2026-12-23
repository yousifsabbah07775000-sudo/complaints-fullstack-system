import { Link } from "react-router-dom";
import { useContext } from "react";
import { ComplaintsContext } from "../ComplaintsContext";
import { AuthContext } from "../AuthContext";

function ComplaintCard({ complaint }) {
  const { onDelete, onToggleDone } = useContext(ComplaintsContext);
  const { user } = useContext(AuthContext);

  const isAdmin = user?.role === "admin";
  const canDelete = isAdmin || complaint.user_id === user?.id;

  return (
    <div className={`card item${complaint.done ? " done" : ""}`}>
      <div className="item-head">
        <Link to={`/complaint/${complaint.id}`} className="link-btn">
          <strong>{complaint.name}</strong>
        </Link>
        <span className="date">{new Date(c.created_at).toLocaleDateString("ar_EG")}</span>
      </div>
      <p>{complaint.text}</p>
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
  );
}

export default ComplaintCard;