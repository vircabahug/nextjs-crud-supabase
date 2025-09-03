"use client";

import { fetchMyPosts } from "@/lib/api/posts";
import { useUser } from "@/lib/context/userContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { updatePost, deletePost } from "@/lib/api/posts";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Navigation } from "@/components/common/nav-menu";

export default function MyPostsPage() {
  const { user, session, isLoading } = useUser();
  const [posts, setPosts] = useState<any[]>([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const handleUpdateButton = (post: any) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingPostId(post.id);
    setIsDialogOpen(true);
  };

  const handleUpdatePost = async (
    title: string,
    content: string,
    editingPostId: number
  ) => {
    try {
      const data = await updatePost(title, content, editingPostId);
      setIsDialogOpen(false);
      setPosts((prevPost) =>
        prevPost.map((post) =>
          post.id === editingPostId ? editingPostId : post
        )
      );
      return data;
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  };

  const loadMyPosts = async () => {
    try {
      if (user) {
        const data = await fetchMyPosts();

        setPosts(data);
        return data;
      }
    } catch (error) {
      if (error instanceof Error)
        console.error("Error loading my posts", error.message);
    }
  };

  const handleDeletePost = async (postId: number) => {
    try {
      const data = await deletePost(postId);

      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));

      return data;
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  };
  const formatDate = (dateString: string) =>
    dateString ? format(new Date(dateString), "MMM dd, yyyy hh:mm a") : "-";

  useEffect(() => {
    loadMyPosts();
  }, [user, isLoading]);

  return (
    <div>
      <Navigation />
      <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.length === 0 && (
          <p className="text-center col-span-full">You have no posts.</p>
        )}

        {posts.map((post) => (
          <Card
            key={post.id}
            className="shadow-md hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {post.content}
              </p>
              <p className="text-xs text-gray-500 mb-2">
                Created At: {formatDate(post.created_at)}
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpdateButton(post)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeletePost(post.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Post</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={(e) => {
                  handleUpdatePost(title, content, editingPostId!);
                }}
              >
                Save
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
