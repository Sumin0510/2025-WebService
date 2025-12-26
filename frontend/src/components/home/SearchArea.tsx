import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function SearchArea() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);

  useEffect(() => {
    const t = setTimeout(() => {
      const trimmed = query.trim();
      if (!trimmed) {
        navigate("/", { replace: true });
      } else {
        navigate(`/?q=${encodeURIComponent(trimmed)}`, { replace: true });
      }
    }, 300);

    return () => clearTimeout(t);
  }, [query, navigate]);

  return (
    <section className="search-area">
      <h2 className="search-area__title">Blog Posts</h2>
      <p className="search-area__desc">제목으로 게시글을 검색할 수 있습니다.</p>

      <div className="search-area__input-group">
        <input
          className="search-area__input"
          placeholder="제목으로 검색 (예: 여행)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </section>
  );
}
