import { useContext } from "react";
import { Link } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintList from "../components/ComplaintList";
import FilterBar from "../components/FilterBar";
import { AuthContext } from "../AuthContext";
import { ComplaintsContext } from "../ComplaintsContext";
function HomePage({
  onAdd,
  filter,
  onFilterChange,
  loading,
  error,
  complaints,
}) {
  const { user, logout } = useContext(AuthContext);
  const { page, setPage } = useContext(ComplaintsContext);
  return (
    <div className="page" dir="rtl">
      <div className="page-head" style={{ marginBottom: "16px" }}>
        <div>
          <h1>الشكاوى</h1>
          <span style={{ fontSize: "13px", color: "#6b7280" }}>
            أهلاً يا {user?.name} ({user?.role === "admin" ? "مدير" : "مستخدم"})
          </span>
        </div>
        <button className="del" onClick={logout}>
          تسجيل خروج
        </button>
      </div>
      <ComplaintForm onAdd={onAdd} />
      <FilterBar value={filter} onChange={onFilterChange} />

      {loading ? (
        <p>جاري تحميل الشكاوى...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <ComplaintList complaints={complaints} />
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
      <Link to="/done" className="link-btn">
        الشكاوي اللي اتحلت
      </Link>
    </div>
  );
}

export default HomePage;
