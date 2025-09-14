import axios from "axios";

export async function getAllPostsApi() {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params: {
          limit: 10,
          sort: "-createdAt",
        },
      }
    );
    return data;
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}

export async function getSinglePostApi(postId) {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}

export async function createPostApi(formDate) {
  try {
    const { data } = await axios.post(
      `https://linked-posts.routemisr.com/posts`,
      formDate,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}

export async function updatePostApi(formDate, postId) {
  try {
    const { data } = await axios.put(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      formDate,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}

export async function deletePostApi(
  postId,
  token = localStorage.getItem("token")
) {
  try {
    const { data } = await axios.delete(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token,
        },
      }
    );
    return data;
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}

export async function getUserPostsApi(userId) {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/users/${userId}/posts?limit=9999`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data; // { message, paginationInfo, posts }
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}
