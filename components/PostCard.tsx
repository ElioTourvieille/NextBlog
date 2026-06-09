import type { Post } from "@/app/lib/posts";
import Image from "next/image";
import Link from "next/link";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="border border-gray-800 rounded-xl overflow-hidden hover:border-gray-800 transition-colors group">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm text-blue-400 bg-blue-400/10 px-3 py-1 rounded">
            {post.category}
          </span>
          <span className="text-sm text-gray-500">
            {post.readTime} de lecture
          </span>
        </div>
        <h2 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {post.author} -{" "}
            {new Date(post.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="text-sm text-blue-400 hover:text-blue-300 font-medium"
          >
            Lire la suite
          </Link>
        </div>
      </div>
    </article>
  );
}
