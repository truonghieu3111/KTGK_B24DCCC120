import React, { useState } from "react";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import PostDetail from "./components/PostDetail";
import type { Post } from "./types/Post";

const samplePosts: Post[] = [
  {
    id: 1,
    title: "Cách học React nhanh cho người mới",
    content:
      "React là một thư viện mạnh mẽ để xây dựng giao diện người dùng. Bắt đầu bằng cách học JSX, Component và Props trước.",
    author: "Hiếu Trương",
    thumbnail: "https://via.placeholder.com/150",
    category: "Lập trình",
    date: "2025-10-23",
  },
  {
    id: 2,
    title: "Lập trình TypeScript dễ hay khó?",
    content:
      "TypeScript giúp code JavaScript an toàn và dễ bảo trì hơn nhờ vào hệ thống kiểu tĩnh. Ban đầu hơi khó, nhưng rất đáng học!",
    author: "Nguyễn Minh",
    thumbnail: "https://via.placeholder.com/150",
    category: "Công nghệ",
    date: "2025-10-20",
  },
];


const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(samplePosts); // 👈 Khởi tạo bằng samplePosts
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const handleAddPost = (post: Post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const handleSelectPost = (post: Post) => {
    setSelectedPost(post);
  };

  const handleBack = () => {
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Mini Blog App
      </h1>

      {!selectedPost && (
        <>
          <PostForm onAddPost={handleAddPost} />
          <PostList posts={posts} onSelectPost={handleSelectPost} />
        </>
      )}

      {selectedPost && <PostDetail post={selectedPost} onBack={handleBack} />}
    </div>
  );
};

export default App;
