import { getAllPosts } from "@/app/lib/posts";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const posts = getAllPosts();
  return NextResponse.json(posts);
}
