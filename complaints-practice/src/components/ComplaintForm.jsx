import { useState } from "react";

export default function ComplaintForm({ onAdd }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd({
      name: name.trim() || "بدون اسم",
      text: text.trim(),
    });

    setName("");
    setText("");
  }

  return (
    <div>
      <form className="card" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="الاسم (اختياري)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="input"
          placeholder="اكتب شكوتك"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit">
          إضافة شكوى
        </button>
      </form>
    </div>
  );
}
