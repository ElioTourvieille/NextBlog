import { Metadata } from "next";
import { getAllPosts } from "../lib/posts";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tous nos articles sur le développement web",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto py-16 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-6">Blog</h1>
        <p className="text-gray-400">
          {posts.length} {posts.length === 1 ? "article" : "articles"} publiés
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
