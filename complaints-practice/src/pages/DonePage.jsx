import { Link } from "react-router-dom";
function DonePage({ complaints }) {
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
      <Link to="/" className="link-btn">رجوع للشكاوى</Link>
    </div>
  );
}

export default DonePage;
