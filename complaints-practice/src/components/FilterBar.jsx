import { useContext } from "react";
import { ComplaintsContext } from "../ComplaintsContext";
function FilterBar({ value, onChange }) {
  const {setPage} = useContext(ComplaintsContext);
  return (
    <div className="filters">
      <button
        className={value === "all" ? "on" : ""}
        onClick={() => {
          onChange("all");
          setPage(1);
        }}
      >
        الكل
      </button>
      <button
        className={value === "false" ? "on" : ""}
        onClick={() => {
          onChange("false");
          setPage(1);
        }}
      >
        مفتوحة
      </button>
      <button
        className={value === "true" ? "on" : ""}
        onClick={() => {
          onChange("true");
          setPage(1);
        }}
      >
        مغلقة
      </button>
    </div>
  );
}

export default FilterBar;
