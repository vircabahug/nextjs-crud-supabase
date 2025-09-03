export async function fetchPosts() {
  try {
    const response = await fetch("/api/posts");
    const data = await response.json();
    console.log("Fetched posts:", data);

    return data;
  } catch (error) {
    throw error;
  }
}

export async function fetchMyPosts() {
  try {
    const response = await fetch("/api/posts/myposts");
    const data = await response.json();
    console.log("Fetched my posts:", data);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function createPost(title: string, content: string) {
  try {
    const response = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    const data = response.json();

    return data;
  } catch (error) {
    throw error;
  }
}

export async function deletePost(id: number) {
  try {
    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function updatePost(title: string, content: string, id: number) {
  const res = await fetch(`/api/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title, content }),
  });
  const data = await res.json();
  return data;
}
