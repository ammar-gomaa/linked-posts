# 💬 Linked Posts

A social media feed app built with **React 19**. Users can sign up, publish posts with images, comment, edit and delete their content, and update their profile photo. The feed uses infinite scroll.

**[🔗 Live Demo](https://linked-posts-seven.vercel.app)**

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![HeroUI](https://img.shields.io/badge/HeroUI-000000?style=flat)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat&logo=zod&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=flat&logo=reacthookform&logoColor=white)

---

## ✨ Features

- **Authentication**: register and login forms validated with **Zod** schemas and **React Hook Form**, with the auth state held in a global `AuthContext`.
- **Protected routing**: separate `ProtectedRoute` and `AuthProtectedRoute` layouts, so guests can't reach the feed and logged-in users can't reach the auth pages.
- **Infinite-scroll feed**: paginated posts that load as you scroll, using `IntersectionObserver` and sorted newest first.
- **Posts CRUD**: create posts with text and an image, then edit or delete your own posts.
- **Comments**: add comments and view them on the post details page.
- **Profile**: view your profile data and upload a new profile photo with a live preview.
- **Polished UI**: HeroUI components, a loading screen and a 404 page.

## 🧱 Tech Stack

| Area | Tools |
|------|-------|
| Core | React 19, React Router 7, Vite 7 |
| Styling / UI | Tailwind CSS v4, HeroUI |
| Forms & validation | React Hook Form, Zod, `@hookform/resolvers` |
| Data | Axios, with a service layer (`postService`, `commentService`, `AuthServices`, `infiniteScrollService`) |

## 📂 Project Structure

```
src/
├── Pages/        # FeedPage, PostDetailsPage, ProfilePage, Login, Register, NotFound
├── Components/   # PostCard (Header/Body/Footer), CreatePost, Comment, Navbar ...
├── Layouts/      # MainLayout, AuthLayout, ProtectedRoute, AuthProtectedRoute
├── Context/      # AuthContext
├── Services/     # API calls, separated from the UI
└── Schema/       # Zod schemas for login and register
```

## 🚀 Getting Started

```bash
git clone https://github.com/ammar-gomaa/linked-posts.git
cd linked-posts
npm install
npm run dev
```

## 🔌 API

The app uses the [Route Academy Linked Posts API](https://linked-posts.routemisr.com) for users, posts and comments.

## 📌 What I Learned

- Separating API logic into a service layer so the components stay focused on UI.
- Schema-first form validation with Zod and React Hook Form.
- Implementing paginated infinite scrolling and route guards in React Router.

---

Built by **[Ammar Gomaa](https://github.com/ammar-gomaa)**
