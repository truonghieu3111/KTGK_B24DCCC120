import React, { useState } from "react";
import type { Post } from "../types/Post";

interface PostFormProps {
  onAddPost: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    thumbnail: "",
    content: "",
    category: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPost: Post = {
      id: Date.now(),
      title: formData.title,
      author: formData.author,
      thumbnail: formData.thumbnail || "https://via.placeholder.com/300x200",
      content: formData.content,
      category: formData.category,
      date: new Date().toLocaleDateString(),
    };
    onAddPost(newPost);
    setFormData({ title: "", author: "", thumbnail: "", content: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4">
      <h2 className="text-xl font-bold text-blue-600 text-center">📝 Thêm bài viết mới</h2>

      <input
        type="text"
        name="title"
        placeholder="Tiêu đề"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="text"
        name="author"
        placeholder="Tác giả"
        value={formData.author}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="text"
        name="thumbnail"
        placeholder="Link ảnh thumbnail"
        value={formData.thumbnail}
        onChange={handleChange}
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="text"
        name="category"
        placeholder="Thể loại"
        value={formData.category}
        onChange={handleChange}
        className="w-full p-2 border rounded-lg"
      />

      <textarea
        name="content"
        placeholder="Nội dung bài viết..."
        value={formData.content}
        onChange={handleChange}
        required
        rows={5}
        className="w-full p-2 border rounded-lg"
      />

      <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
        Thêm bài viết
      </button>
    </form>
  );
};

export default PostForm;
