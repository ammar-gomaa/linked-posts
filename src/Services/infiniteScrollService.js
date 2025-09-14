import axios from "axios";

export async function getPostsPageApi(page = 1, limit = 10) {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params: {
          limit,
          page,
          sort: "-createdAt",
        },
      }
    );
    return data; // { message, paginationInfo, posts }
  } catch (error) {
    return error?.response?.data ?? { message: false, error: "Network error" };
  }
}
