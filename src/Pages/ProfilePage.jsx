import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { getUserPostsApi } from "../Services/postService";
import CreatePost from "../Components/CreatePost";
import PostCard from "../Components/PostCard";
import LoadingScreen from "../Components/LoadingScreen";
import { Button, Spinner } from "@heroui/react";
import {
  uploadProfilePhotoApi,
  getUserDataApi,
} from "../Services/AuthServices";

export default function ProfilePage() {
  const { userData, setUserData } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function getMyPosts() {
    if (!userData?._id) return;
    setLoading(true);
    const response = await getUserPostsApi(userData._id);
    setPosts(response?.posts ?? []);
    setLoading(false);
  }

  useEffect(() => {
    getMyPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData?._id]);

  return (
    <div className="w-4/6 mx-auto">
      {/* Profile photo uploader */}
      <div className="bg-white rounded-md shadow-md py-3 px-3 my-5">
        <div className="flex items-center gap-4">
          <img
            onError={(e) =>
              (e.target.src =
                "https://i0.wp.com/e-quester.com/wp-content/uploads/2021/11/placeholder-image-person-jpg.jpg?fit=820%2C678&ssl=1")
            }
            className="rounded-full w-14 h-14 object-cover"
            src={photoPreview || userData?.photo}
            alt={userData?.name || "profile"}
          />
          <label className="cursor-pointer hover:text-blue-500 flex items-center gap-2">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                setPhotoFile(file);
                setPhotoPreview(URL.createObjectURL(file));
                e.target.value = "";
              }}
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-6"
            >
              <path d="M5.25 6.75A1.5 1.5 0 0 1 6.75 5.25h10.5a1.5 1.5 0 0 1 1.5 1.5v10.5a1.5 1.5 0 0 1-1.5 1.5H6.75a1.5 1.5 0 0 1-1.5-1.5V6.75Z" />
            </svg>
            <span>Choose photo</span>
          </label>
          <Button
            isDisabled={!photoFile}
            isLoading={isUploading}
            color="primary"
            onPress={async () => {
              if (!photoFile) return;
              setIsUploading(true);
              const form = new FormData();
              form.append("photo", photoFile);
              const res = await uploadProfilePhotoApi(form);
              if (res?.message) {
                // refresh user data to reflect new photo
                const refreshed = await getUserDataApi();
                if (refreshed?.message) {
                  setUserData(refreshed.user);
                  setPhotoPreview("");
                }
                setPhotoFile(null);
              }
              setIsUploading(false);
            }}
          >
            Save photo
          </Button>
        </div>
      </div>
      <CreatePost callback={getMyPosts} />
      {loading ? (
        <LoadingScreen />
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            commentLimit={1}
            callback={getMyPosts}
          />
        ))
      )}
    </div>
  );
}
