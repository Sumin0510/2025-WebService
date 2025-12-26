// src/components/Header.tsx
import { NavLink, useNavigate } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";
import { useAuthStore } from "../stores/useAuthStore";

export default function Header() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const unsetAuth = useAuthStore((s) => s.unsetAuth);

  const handleLogout = async () => {
    try {
      const { status } = await axiosInstance.post("/logout");
      if (status === 200) {
        unsetAuth();
        navigate("/");
      } else {
        throw new Error("로그아웃에 실패했습니다.");
      }
    } catch (e: any) {
      alert(e?.message ?? "로그아웃 중 오류가 발생했습니다.");
    }
  };

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink to="/" className="header__logo">
          Blog Project
        </NavLink>

        <nav className="header__nav">
          <NavLink to="/write" className="header__link">
            글쓰기
          </NavLink>

          {!user ? (
            <NavLink to="/auth" className="header__link">
              인증
            </NavLink>
          ) : (
            <button type="button" className="header__link header__btn" onClick={handleLogout}>
              로그아웃
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
