import React from "react";
import type { Post } from "../types/Post";

interface PostCardProps {
  post: Post;
  onSelectPost: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onSelectPost }) => {
  return (
    <div
      onClick={() => onSelectPost(post)}
      className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition duration-200 cursor-pointer"
    >
      {/* Ảnh thumbnail */}
      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        {/* Danh mục */}
        <span className="text-sm text-blue-600 font-semibold uppercase">
          {post.category}
        </span>

        {/* Tiêu đề */}
        <h2 className="text-xl font-bold mt-1 mb-2 text-gray-800">
          {post.title}
        </h2>

        {/* Tác giả + ngày */}
        <p className="text-sm text-gray-500 mb-3">
          {post.author} • {post.date}
        </p>

        {/* Nội dung tóm tắt */}
        <p className="text-gray-700 line-clamp-3">{post.content}</p>
      </div>
    </div>
  );
};

export default PostCard;
