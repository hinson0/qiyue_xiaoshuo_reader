import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore(
  "user",
  () => {
    const token = ref<string>(localStorage.getItem("token") || "");
    const profile = ref<{
      id: string;
      nickname: string;
      avatar?: string;
    } | null>(null);

    function setToken(t: string) {
      token.value = t;
      localStorage.setItem("token", t);
    }
    function logout() {
      token.value = "";
      profile.value = null;
      localStorage.removeItem("token");
    }

    return { token, profile, setToken, logout };
  },
);
