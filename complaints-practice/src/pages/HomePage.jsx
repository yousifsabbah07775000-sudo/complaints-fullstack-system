import { Link } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintList from "../components/ComplaintList";
import FilterBar from "../components/FilterBar";

function HomePage({
  complaints,
  filter,
  onFilterChange,
  onAdd
}) {
  return (
    <div className="page" dir="rtl">
      <h1>الشكاوى</h1>
      <ComplaintForm onAdd={onAdd} />

      <FilterBar value={filter} onChange={onFilterChange} />
      <p className="count">عدد الشكاوى: {complaints.length}</p>

      <ComplaintList
        complaints={complaints}
      />
      <Link to="/done" className="link-btn">الشكاوي اللي اتحلت</Link>
    </div>
  );
}

export default HomePage;
