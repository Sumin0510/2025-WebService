
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";
import { useAuthStore } from "../stores/useAuthStore";

type Category = "Travel" | "Food" | "Life";

export default function Write() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [writer, setWriter] = useState(user?.username ?? ""); // 로그인 사용자 이름으로 초기화
  const [content, setContent] = useState("");

  const [thumbnail, setThumbnail] = useState<string>("");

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

    if (!title || !category || !writer || !thumbnail || !content) {
      alert("모든 항목을 입력해 주세요.");
      return;
    }

    try {
      const { status } = await axiosInstance.post("/posts", {
        title,
        category,
        username: user?.username, 
        thumbnail,
        desc, 
      });

      if (status === 201 || status === 200) {
        alert("글이 등록되었습니다.");
        navigate("/");
      } else {
        throw new Error("글 등록에 실패했습니다.");
      }
    } catch (e: any) {
      alert(e?.message ?? "글 등록 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="page__write">
      <h2 className="page__write-text">새로운 글 작성</h2>

      <form onSubmit={handleSubmit}>
        <div className="page__write-form">
          <div className="page__write-group">
            <label htmlFor="title" className="page__write-label">
              제목
            </label>
            <input
              type="text"
              name="title"
              id="title"
              className="page__write-input"
              placeholder="Type product name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="category" className="page__write-label">
              카테고리
            </label>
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
            <label htmlFor="writer" className="page__write-label">
              작성자
            </label>
            <input
              type="text"
              name="writer"
              id="writer"
              className="page__write-input"
              placeholder="Type product name"
              value={writer}
              onChange={(e) => setWriter(e.target.value)}
              required
            />
          </div>

          <div className="page__write-group">
            <div>
              <label htmlFor="user_avatar" className="page__write-label">
                썸네일
              </label>

              <label className="page__write-file--hidden" htmlFor="user_avatar">
                Upload file
              </label>

              <input
                className="page__write-file"
                aria-describedby="user_avatar_help"
                id="user_avatar"
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                required={!thumbnail}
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
            <label htmlFor="description" className="page__write-label">
              내용
            </label>
            <textarea
              id="description"
              className="page__write-textarea"
              placeholder="Your description here"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="page--btn">
          글등록
        </button>
      </form>
    </div>
  );
}
