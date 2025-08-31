
import apiClient from "./apiclient";

export const submitFeedback = (message) =>
  apiClient.post("/feedback", { message });
