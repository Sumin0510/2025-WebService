// src/pages/Auth.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";
import { useAuthStore } from "../stores/useAuthStore";

export default function Auth() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  // 로그인 / 회원가입 탭 상태
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  // 로그인 폼 상태
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // 회원가입 폼 상태
  const [signupEmail, setSignupEmail] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");

  // 로그인 처리
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { data, status } = await axiosInstance.post("/login", {
        email: loginEmail,
        password: loginPassword,
      });

      if (status === 200) {
        // PDF 기준: 로그인 성공 시 user + accessToken 저장
        setAuth(data.user, data.accessToken);
        navigate("/");
      } else {
        throw new Error("로그인에 실패했습니다.");
      }
    } catch (e: any) {
      alert(e?.message ?? "로그인 중 오류가 발생했습니다.");
    }
  };

  // 회원가입 처리
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupPassword !== signupConfirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      const { status } = await axiosInstance.post("/signup", {
        email: signupEmail,
        username: signupName,
        password: signupPassword,
      });

      if (status === 201) {
        alert("회원가입이 완료되었습니다. 로그인 해주세요.");
        setActiveTab("login");
      } else {
        throw new Error("회원가입에 실패했습니다.");
      }
    } catch (e: any) {
      alert(e?.message ?? "회원가입 중 오류가 발생했습니다.");
    }
  };

  return (
    <article className="page-auth">
      <section className="page-auth__container">
        {/* 로그인 / 회원가입 토글 */}
        <nav className="page-auth__toggle">
          <button
            type="button"
            className={`page-auth__toggle-button ${
              activeTab === "login"
                ? "page-auth__toggle-button--active"
                : ""
            }`}
            onClick={() => setActiveTab("login")}
          >
            로그인
          </button>
          <button
            type="button"
            className={`page-auth__toggle-button ${
              activeTab === "signup"
                ? "page-auth__toggle-button--active"
                : ""
            }`}
            onClick={() => setActiveTab("signup")}
          >
            회원가입
          </button>
        </nav>

        <div className="page-auth__form-section">
          {/* 로그인 폼 */}
          {activeTab === "login" && (
            <form className="auth-form auth-form--active" onSubmit={handleLogin}>
              <label htmlFor="login-email" className="a11y-hidden">
                이메일
              </label>
              <input
                type="email"
                id="login-email"
                className="auth-form__input"
                placeholder="이메일"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />

              <label htmlFor="login-password" className="a11y-hidden">
                비밀번호
              </label>
              <input
                type="password"
                id="login-password"
                className="auth-form__input"
                placeholder="비밀번호"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />

              <button type="submit" className="auth-form__submit">
                로그인
              </button>
            </form>
          )}

          {/* 회원가입 폼 */}
          {activeTab === "signup" && (
            <form className="auth-form auth-form--active" onSubmit={handleSignup}>
              <label htmlFor="signup-email" className="a11y-hidden">
                이메일
              </label>
              <input
                type="email"
                id="signup-email"
                className="auth-form__input"
                placeholder="이메일"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />

              <label htmlFor="signup-name" className="a11y-hidden">
                이름
              </label>
              <input
                type="text"
                id="signup-name"
                className="auth-form__input"
                placeholder="이름"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required
              />

              <label htmlFor="signup-password" className="a11y-hidden">
                비밀번호
              </label>
              <input
                type="password"
                id="signup-password"
                className="auth-form__input"
                placeholder="비밀번호"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />

              <label
                htmlFor="signup-confirm-password"
                className="a11y-hidden"
              >
                비밀번호 확인
              </label>
              <input
                type="password"
                id="signup-confirm-password"
                className="auth-form__input"
                placeholder="비밀번호 확인"
                value={signupConfirmPassword}
                onChange={(e) => setSignupConfirmPassword(e.target.value)}
                required
              />

              <button type="submit" className="auth-form__submit">
                회원가입
              </button>
            </form>
          )}
        </div>
      </section>
    </article>
  );
}
