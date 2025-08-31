
import apiClient from "./apiclient";

export const signup = (data) => apiClient.post("/users/signup", data);
export const login = (data) => apiClient.post("/users/login", data);
export const getProfile = () => apiClient.get("/users/profile");
