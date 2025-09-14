import axios from "axios";

export async function getUserDataApi() {
  try {
    let { data } = await axios.get(
      `https://linked-posts.routemisr.com/users/profile-data`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  } catch (err) {
    return err.response.data;
  }
}

export async function sendRegisterDate(userDate) {
  try {
    let { data } = await axios.post(
      `https://linked-posts.routemisr.com/users/signup`,
      userDate
    );

    return data;
  } catch (err) {
    return err.response.data;
  }
}

export async function sendLoginDate(userDate) {
  try {
    let { data } = await axios.post(
      `https://linked-posts.routemisr.com/users/signin`,
      userDate
    );

    return data;
  } catch (err) {
    return err.response.data;
  }
}

export async function uploadProfilePhotoApi(formData) {
  try {
    const { data } = await axios.put(
      `https://linked-posts.routemisr.com/users/upload-photo`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (err) {
    return err?.response?.data ?? { message: false, error: "Network error" };
  }
}
