import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSinglePostApi } from "../Services/postService";
import PostCard from "../Components/PostCard";
import LoadingScreen from "../Components/LoadingScreen";

export default function PostDetailsPage() {
  const [post, setPost] = useState(null);
  let { id } = useParams();

  async function getPost() {
    const response = await getSinglePostApi(id);
    if (response.message) {
      setPost(response.post);
    }
  }

  useEffect(() => {
    getPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="w-4/6 mx-auto">
        {post ? (
          <PostCard post={post} commentLimit={post.comments.length} />
        ) : (
          <LoadingScreen />
        )}
      </div>
    </>
  );
}
