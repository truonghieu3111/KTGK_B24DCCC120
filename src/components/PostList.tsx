import React from "react";
import PostCard from "./PostCard";
import type { Post } from "../types/Post";

interface PostListProps {
  posts: Post[];
  onSelectPost: (post: Post) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onSelectPost }) => {
  if (posts.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        📰 Chưa có bài viết nào. Hãy thêm bài mới nhé!
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onSelectPost={onSelectPost} />
      ))}
    </div>
  );
};

export default PostList;
