
// import { create } from "zustand";

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  /// how to get items from the localStorage:
  accessToken: localStorage.getItem("accessToken") || null,
  refreshToken: localStorage.getItem("refreshToken") || null,
  //          we have two parameters: acc, ref:
  setTokens: ({ accessToken, refreshToken }) => {
    // how to set items to the localStorage:
    if (accessToken) localStorage.setItem("accessToken", accessToken);
    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
    set({accessToken, refreshToken})
  },


  clearTokens: ()=> {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    set({accessToken: null, refreshToken: null})
  }
  // <create>
}));
