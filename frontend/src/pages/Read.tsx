import { useMemo } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";
import { useAuthStore } from "../stores/useAuthStore";
import { useAxios } from "../hooks/useAxios";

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

export default function Read() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user); 

  const { data: post, error, isLoading } = useAxios<Post>(`/posts/${id}`, {} as Post);
  const { data: relatedPosts } = useAxios<Post[]>(`/posts/${id}/related`, []);

  const isMine = useMemo(() => {
    if (!post || !user) return false;
    return post.author === user.email; 
  }, [post, user]);

  const handleDelete = async () => {
    if (!id) return;
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      const { status } = await axiosInstance.delete(`/posts/${id}`);
      if (status === 204 || status === 200) {
        alert("삭제되었습니다.");
        navigate("/");
      } else {
        throw new Error("삭제에 실패했습니다.");
      }
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || "삭제 중 오류가 발생했습니다.");
    }
  };

  if (isLoading) return <div style={{ padding: 20 }}>로딩 중...</div>;
  if (error) return <div style={{ padding: 20 }}>글을 불러오지 못했습니다: {error}</div>;
  if (!post || !post.title) return <div style={{ padding: 20 }}>존재하지 않는 글입니다.</div>;

  return (
    <>
      <article className="page__read">
        <section>
          <strong className="page__read-tag">{post.category}</strong>
          <h2 className="page__read-title">{post.title}</h2>

          <div className="page__read-meta-group">
            <p className="page__read-profile">
              {post.username} • {new Date(post.regdate).toLocaleDateString()}
            </p>

            {isMine && (
              <>
                <button type="button" className="page__read-btn" onClick={() => navigate(`/edit/${post.id}`)}>
                  수정
                </button>
                <button type="button" className="page__read-btn" onClick={handleDelete}>
                  삭제
                </button>
              </>
            )}
          </div>

          {post.thumbnail && (
            <img src={post.thumbnail} alt="" className="page__read-image" />
          )}
        </section>

        <section className="page__read-desc">
          {post.desc
            .split("\n")
            .filter((p) => p.trim().length > 0)
            .map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
        </section>
      </article>

      <article className="page__recommend">
        <h3 className="page__recommend-title">Recommend Reading</h3>
        <ul className="page__recommend-lists">
          {Array.isArray(relatedPosts) &&
            relatedPosts.map((rp) => (
              <li key={rp.id}>
                <NavLink to={`/read/${rp.id}`}>
                  <div className="page__recommend-list">
                    {rp.thumbnail && (
                      <img src={rp.thumbnail} alt="" className="page__recommend-img" />
                    )}
                    <div>
                      <h4 className="page__recommend-subtitle">{rp.title}</h4>
                      <p className="page__recommend-desc">
                        {rp.desc.length > 220 ? rp.desc.slice(0, 220) + "..." : rp.desc}
                      </p>
                    </div>
                  </div>
                </NavLink>
              </li>
            ))}
        </ul>
      </article>
    </>
  );
}
