"use client";

import PostsList from "@/components/common/posts-list";
import { useUser } from "@/lib/context/userContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/common/nav-menu";

export default function Home() {
  const router = useRouter();
  const { user, session, isLoading } = useUser();
  const [error, setError] = useState("");
  console.log("user: " + user);
  console.log("session :" + session);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center p-4 border-b">
        <p className="animate-pulse">Loading user...</p>
      </div>
    );
  return (
    <div>
      <Navigation />
      <PostsList />
    </div>
  );
}
