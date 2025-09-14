import { Button, Spinner } from "@heroui/react";
import React, { useState } from "react";
import { createPostApi, updatePostApi } from "../Services/postService";

export default function CreatePost({
  callback,
  post,
  isUpdating,
  setIsUpdating,
}) {
  const [postBody, setPostBody] = useState(post?.body ?? "");
  const [image, setImage] = useState(post?.image ?? "");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  let response;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("body", postBody);
      if (image instanceof File) formData.append("image", image);

      if (isUpdating) {
        response = await updatePostApi(formData, post.id);
      } else {
        response = await createPostApi(formData);
      }

      if (response?.message) {
        await callback();

        setPostBody("");
        setImage(null);
        setImageUrl("");
        setApiError("");
        if (isUpdating && typeof setIsUpdating === "function") {
          setIsUpdating(false);
        }
      } else {
        setApiError(
          response?.error || "Failed to create post. Please try again."
        );
      }
    } catch (err) {
      setApiError("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleImage(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    // Guard: prevent uploading very large images that the server will reject (413)
    const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2MB
    if (file.size > MAX_IMAGE_BYTES) {
      setApiError("Image is too large. Max size is 2 MB.");
      // Reset chosen file
      e.target.value = "";
      return;
    }

    setApiError("");
    setImage(file);
    setImageUrl(URL.createObjectURL(file));

    e.target.value = "";
  }

  return (
    <>
      <div className="bg-white relative rounded-md shadow-md  py-3 px-3 my-5">
        <form onSubmit={handleSubmit}>
          <textarea
            onChange={(e) => setPostBody(e.target.value)}
            value={postBody}
            placeholder="What's You Are Thinking About"
            className="border w-full p-4 rounded-md resize-none bg-gray-100"
            rows={4}
            name=""
            id=""
          ></textarea>

          {imageUrl && (
            <div className="relative">
              <img src={imageUrl} alt="" />
              <svg
                onClick={() => {
                  setImageUrl("");
                  setImage(null);
                }}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="absolute top-4 end-4 cursor-pointer size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </div>
          )}

          <div className="flex justify-between items-center">
            <label className="cursor-pointer hover:text-blue-500 flex items-center gap-1">
              <input
                onChange={handleImage}
                type="file"
                className="border hidden"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>

              <span>image</span>
            </label>
            {isUpdating && (
              <Button onPress={() => setIsUpdating(false)} color="default">
                {" "}
                Cancel
              </Button>
            )}

            <Button type="submit" color="primary">
              Post
            </Button>
          </div>
        </form>

        {apiError && (
          <div className="mt-2 text-red-600 text-sm">{apiError}</div>
        )}

        {loading && (
          <div className="absolute flex justify-center items-center inset-0 bg-gray-300/50">
            <Spinner />
          </div>
        )}
      </div>
    </>
  );
}
