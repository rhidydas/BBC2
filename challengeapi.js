
import apiClient from "./apiclient";

export const getChallenges = () => apiClient.get("/challenges");
export const completeChallenge = (id) =>
  apiClient.post(`/challenges/complete/${id}`);
