// src/pages/Edit.tsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";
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

type Category = "Travel" | "Food" | "Life";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, isLoading, error } = useAxios<Post>(`/posts/${id}`, {} as Post);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [desc, setDesc] = useState("");
  const [thumbnail, setThumbnail] = useState<string>(""); // base64 or url or ""

  // ✅ 최초 로드 시 폼 채우기
  useEffect(() => {
    if (!post || !post.title) return;
    setTitle(post.title);
    setCategory((post.category as Category) ?? "");
    setDesc(post.desc ?? "");
    setThumbnail(post.thumbnail ?? "");
  }, [post]);

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      if (typeof result === "string") setThumbnail(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      const { status } = await axiosInstance.put(`/posts/${id}`, {
        title,
        category,
        thumbnail: thumbnail || null,
        desc,
      });

      if (status === 200) {
        alert("수정이 완료되었습니다.");
        navigate(`/read/${id}`);
      } else {
        throw new Error("수정에 실패했습니다.");
      }
    } catch (e: any) {
      // 서버가 403을 주면 여기로 옴
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "수정 중 오류가 발생했습니다.";
      alert(msg);
    }
  };

  if (isLoading) return <div style={{ padding: 20 }}>로딩 중...</div>;
  if (error) return <div style={{ padding: 20 }}>글을 불러오지 못했습니다.</div>;
  if (!post || !post.title) return <div style={{ padding: 20 }}>존재하지 않는 글입니다.</div>;

  return (
    <div className="page__write">
      <h2 className="page__write-text">게시글 수정</h2>

      <form onSubmit={handleSubmit}>
        <div className="page__write-form">
          <div className="page__write-group">
            <label htmlFor="title" className="page__write-label">제목</label>
            <input
              id="title"
              className="page__write-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="category" className="page__write-label">카테고리</label>
            <select
              id="category"
              className="page__write-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category | "")}
              required
            >
              <option value="">Select category</option>
              <option value="Travel">Travel</option>
              <option value="Food">Food</option>
              <option value="Life">Life</option>
            </select>
          </div>

          <div>
            <label className="page__write-label">작성자</label>
            <input
              className="page__write-input"
              value={post.username}
              readOnly
            />
          </div>

          <div className="page__write-group">
            <div>
              <label htmlFor="user_avatar" className="page__write-label">썸네일</label>
              <label className="page__write-file--hidden" htmlFor="user_avatar">
                Upload file
              </label>
              <input
                className="page__write-file"
                id="user_avatar"
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
              />

              {thumbnail && (
                <div style={{ marginTop: 12 }}>
                  <img
                    src={thumbnail}
                    alt="thumbnail-preview"
                    style={{ maxWidth: 240, width: "100%", borderRadius: 8 }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="page__write-group">
            <label htmlFor="description" className="page__write-label">내용</label>
            <textarea
              id="description"
              className="page__write-textarea"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="page--btn">수정 저장</button>
      </form>
    </div>
  );
}
