
function FilterBar({value, onChange}) {
  return (
    <div className="filters">
      <button className={value==="all"?"on":""} onClick={() => onChange("all")}>الكل</button>
      <button className={value==="open"?"on":""} onClick={() => onChange("open")}>مفتوحة</button>
      <button className={value==="done"?"on":""} onClick={() => onChange("done")}>مغلقة</button>
    </div>
  );
}

export default FilterBar;
