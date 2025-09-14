import { useEffect, useRef, useState } from "react";
import PostCard from "../Components/PostCard";
import { getAllPostsApi } from "../Services/postService";
import { getPostsPageApi } from "../Services/infiniteScrollService";
import LoadingScreen from "../Components/LoadingScreen";
import CreatePost from "../Components/CreatePost";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [nextPage, setNextPage] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef(null);

  async function getAllPosts() {
    const response = await getAllPostsApi();
    setPosts(response.posts);
    setPage(response?.paginationInfo?.currentPage ?? 1);
    setNextPage(response?.paginationInfo?.nextPage ?? null);
    setHasMore(Boolean(response?.paginationInfo?.nextPage));
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      async (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && hasMore && !isLoadingMore && nextPage) {
          setIsLoadingMore(true);
          const res = await getPostsPageApi(nextPage, 10);
          if (res?.posts?.length) {
            setPosts((prev) => [...prev, ...res.posts]);
            setPage(res?.paginationInfo?.currentPage ?? page + 1);
            setNextPage(res?.paginationInfo?.nextPage ?? null);
            setHasMore(Boolean(res?.paginationInfo?.nextPage));
          } else {
            setHasMore(false);
          }
          setIsLoadingMore(false);
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, isLoadingMore, page, nextPage]);

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <CreatePost callback={getAllPosts} />
        {posts.length === 0 ? (
          <LoadingScreen />
        ) : (
          <>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                commentLimit={1}
                callback={getAllPosts}
              />
            ))}
            <div ref={sentinelRef} />
            {isLoadingMore && <LoadingScreen />}
          </>
        )}
      </div>
    </>
  );
}
