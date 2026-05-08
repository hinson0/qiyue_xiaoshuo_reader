import { useUserStore } from "@/stores/user";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/login",
    component: () => import("@/views/auth/Login.vue"),
    meta: { guest: true },
  },
  {
    path: "/register",
    component: () => import("@/views/auth/Register.vue"),
    meta: { guest: true },
  },
  {
    path: "/",
    component: () => import("@/layouts/TabLayout.vue"),
    children: [
      { path: "", redirect: "/store" },
      {
        path: "store",
        name: "store",
        component: () => import("@/views/store/Bookstore.vue"),
      },
      {
        path: "category",
        name: "category",
        component: () => import("@/views/store/Category.vue"),
      },
      {
        path: "shelf",
        name: "shelf",
        component: () => import("@/views/me/Bookshelf.vue"),
        meta: { auth: true },
      },
      {
        path: "me",
        name: "me",
        component: () => import("@/views/me/Me.vue"),
      },
    ],
  },
  { path: "/search", component: () => import("@/views/store/Search.vue") },
  { path: "/book/:id", component: () => import("@/views/book/Detail.vue") },
  { path: "/book/:id/toc", component: () => import("@/views/book/Toc.vue") },
  {
    path: "/book/:id/read/:chapterId",
    component: () => import("@/views/reader/Reader.vue"),
  },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to) => {
  const user = useUserStore();
  if (to.meta.auth && !user.token)
    return { path: "/login", query: { redirect: to.fullPath } };
  if (to.meta.guest && user.token) return "/store";
});

export default router;
