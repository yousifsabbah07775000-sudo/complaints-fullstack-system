import { useContext } from "react";
import { ComplaintsContext } from "../ComplaintsContext";
import { Link } from "react-router-dom";

function DonePage({ complaints }) {
  const { page, setPage } = useContext(ComplaintsContext);

  return (
    <div className="page" dir="rtl">
      <h2> الشكاوي اللي اتحلت</h2>
      {complaints.length === 0 ? (
        <div className="card empty">
          <p>مفيش شكاوى اتحلت لسه</p>
        </div>
      ) : (
        complaints.map((c) => (
          <div className="card item" key={c.id}>
            <strong>{c.name}</strong>
            <p>{c.text}</p>
            <span className="date">{c.date}</span>
          </div>
        ))
      )}
      <div>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          السابق
        </button>

        <span>صفحة {page}</span>

        <button
          disabled={complaints.length < 5}
          onClick={() => setPage((p) => p + 1)}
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
