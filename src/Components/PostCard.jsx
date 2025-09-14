import React, { useContext, useState } from "react";
import PostHeader from "./Card/PostHeader";
import PostBody from "./Card/PostBody";
import PostFooter from "./Card/PostFooter";
import Comment from "./Comment";
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
  Spinner,
} from "@heroui/react";
import {
  createCommentApi,
  getPostCommentsApi,
} from "../Services/commentService";
import { AuthContext } from "../Context/AuthContext";
import CreatePost from "../Components/CreatePost";
import { deletePostApi } from "../Services/postService";

export default function PostCard({ post, commentLimit, callback }) {
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { userData } = useContext(AuthContext);

  async function createComment(e) {
    setLoading(true);
    e.preventDefault();

    const response = await createCommentApi(commentContent, post.id);

    if (response.message) {
      setComments(response.comments);
      setCommentContent("");
    }

    setLoading(false);
  }

  async function getPostComments() {
    const response = await getPostCommentsApi(post.id);
    setComments(response.comments);
  }

  async function handleDeletePost() {
    setIsDeleting(true);
    const response = await deletePostApi(post.id);
    if (response?.message) {
      await callback();
    }
    setIsDeleting(false);
  }

  // console.log(post.user._id);

  return (
    <>
      {isUpdating ? (
        <CreatePost
          post={post}
          callback={callback}
          isUpdating={isUpdating}
          setIsUpdating={setIsUpdating}
        />
      ) : (
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 relative">
          {isDeleting && (
            <div className="absolute inset-0 z-10 bg-white/60 flex items-center justify-center">
              <Spinner size="lg" />
            </div>
          )}
          <div className="w-full h-16  items-center flex justify-between ">
            <PostHeader
              photo={post.user.photo}
              name={post.user.name}
              date={post.createdAt}
            />
            {userData._id === post.user._id && (
              <>
                <Dropdown>
                  <DropdownTrigger>
                    <svg
                      className="w-16 cursor-pointer"
                      xmlns="http://www.w3.org/2000/svg"
                      width={27}
                      height={27}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#b0b0b0"
                      strokeWidth={2}
                      strokeLinecap="square"
                      strokeLinejoin="round"
                    >
                      <circle cx={12} cy={12} r={1} />
                      <circle cx={19} cy={12} r={1} />
                      <circle cx={5} cy={12} r={1} />
                    </svg>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="Dynamic Actions">
                    <DropdownItem
                      onClick={() => setIsUpdating(true)}
                      key="edit"
                    >
                      Edit
                    </DropdownItem>
                    <DropdownItem
                      onClick={handleDeletePost}
                      key="delete"
                      className="text-danger"
                      color="danger"
                      isDisabled={isDeleting}
                    >
                      Delete
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </>
            )}
          </div>
          <PostBody body={post.body} image={post.image} />
          <PostFooter postId={post.id} commentsNumber={comments.length} />

          <form onSubmit={createComment} className="flex gap-2 mb-2">
            <Input
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              variant="bordered"
              placeholder="Comment....."
            />
            <Button
              isLoading={loading}
              type="submit"
              disabled={commentContent.length < 2}
              color="primary"
            >
              Add Comment
            </Button>
          </form>

          {comments.length > 0 &&
            comments
              .slice(0, commentLimit)
              .map((comment) => (
                <Comment
                  callback={getPostComments}
                  postUserId={post.user._id}
                  comment={comment}
                  key={comment._id}
                />
              ))}
        </div>
      )}
    </>
  );
}
