import { NavLink, useSearchParams } from "react-router-dom";
import { useAxios } from "../../hooks/useAxios";

type Post = {
  id: number;
  title: string;
  category: string;
  username: string;
  author: string;
  thumbnail: string | null;
  desc: string;
  regdate: string;
};

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return iso;
  }
}

export default function PostArea() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();

  // ✅ q 있으면 검색 API, 없으면 전체 목록 API
  const endpoint = q ? `/posts/search?title=${encodeURIComponent(q)}` : "/posts";

  const { data: posts, isLoading, error } = useAxios<Post[]>(endpoint, []);

  return (
    <section className="posts-area">
      {isLoading && <div style={{ padding: 12 }}>로딩 중...</div>}
      {error && <div style={{ padding: 12 }}>불러오기 실패: {error}</div>}

      {Array.isArray(posts) &&
        posts.map((p) => (
          <article key={p.id} className="posts-area__post">
            <NavLink to={`/read/${p.id}`} className="posts-area__link">
              {p.thumbnail ? (
                <img src={p.thumbnail} alt="" className="posts-area__thumbnail" />
              ) : (
                <div className="posts-area__thumbnail posts-area__thumbnail--empty" />
              )}

              <div className="posts-area__content">
                <strong className="posts-area__tag">{p.category}</strong>
                <h3 className="posts-area__title">{p.title}</h3>

                <p className="posts-area__meta">
                  {p.username} • {formatDate(p.regdate)}
                </p>

                <p className="posts-area__excerpt">
                  {p.desc.length > 120 ? p.desc.slice(0, 120) + "..." : p.desc}
                </p>
              </div>
            </NavLink>
          </article>
        ))}

      {!isLoading && Array.isArray(posts) && posts.length === 0 && (
        <div style={{ padding: 12 }}>게시글이 없습니다.</div>
      )}
    </section>
  );
}
