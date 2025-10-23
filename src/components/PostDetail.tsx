import React from "react";
import type { Post } from "../types/Post";

interface PostDetailProps {
  post: Post | null;
  onBack: () => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ post, onBack }) => {
  if (!post) return null;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md">
      <button onClick={onBack} className="text-blue-600 underline mb-4">← Quay lại</button>

      <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
      <p className="text-gray-500 mb-4">Tác giả: {post.author} | Ngày: {post.date}</p>
      <img src={post.thumbnail} alt={post.title} className="w-full h-64 object-cover rounded-lg mb-4" />
      <p className="text-gray-700 leading-relaxed">{post.content}</p>
      <span className="mt-3 inline-block text-sm text-white bg-blue-500 px-3 py-1 rounded-lg">
        {post.category}
      </span>
    </div>
  );
};

export default PostDetail;
