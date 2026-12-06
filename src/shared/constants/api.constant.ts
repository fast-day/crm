export const isDev = import.meta.env.VITE_NODE_ENV === "development";

const localApiUrl = import.meta.env.VITE_LOCAL_API_URL ?? "http://localhost:8080"

export const apiUrl = (isDev ? localApiUrl : import.meta.env.VITE_API_URL)?.replace(/\/$/, "") || "";
export const API_VERSION = import.meta.env.VITE_API_VERSION || "v1";
