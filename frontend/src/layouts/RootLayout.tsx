// src/layouts/RootLayout.tsx
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function RootLayout() {
  return (
    <div className="page">
      <main className="page__content">
        <Outlet />
      </main>
      <footer className="footer">
        <p className="footer__text">
          © 2025. Web Service Design
        </p>
      </footer>
    </div>
  );
}
