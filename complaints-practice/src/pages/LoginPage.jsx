import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../AuthContext";

function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const url = isRegister
      ? "http://localhost:3000/register"
      : "http://localhost:3000/login";

    const payload = isRegister
      ? { name, email, password }
      : { email, password };

    try {
      const res = await axios.post(url, payload);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "حدث خطأ في الاتصال بالسيرفر");
    } finally {
      setSubmitting(false);
    }
  };

  function getButtonText() {
    if (submitting) {
      return isRegister ? "جاري التسجيل..." : "جاري التحقق...";
    }
    return isRegister ? "تسجيل حساب" : "دخول";
  }

  return (
    <div className="page" dir="rtl">
      <h1>{isRegister ? "إنشاء حساب جديد" : "تسجيل الدخول"}</h1>
      <form className="card" onSubmit={handleSubmit}>
        {isRegister && (
          <input
            className="input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="الاسم"
            required
          />
        )}
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="البريد الإلكتروني"
          required
        />
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="كلمة المرور"
          required
        />
        {error && <p style={{ color: "#ef4444", fontSize: "14px" }}>{error}</p>}
        <button className="btn" type="submit" disabled={submitting}>
          {getButtonText()}
        </button>
        <p style={{ marginTop: "12px", textAlign: "center", fontSize: "14px" }}>
          <button
            type="button"
            className="link-btn"
            style={{ background: "none", border: 0, cursor: "pointer" }}
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister
              ? "عندك حساب بالفعل؟ سجل دخول"
              : "معندكش حساب؟ اعمل حساب جديد"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
