import axios from "axios";
import { useAuthStore } from "../store/authStore.js";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api"
});

export const apiBaseUrl = http.defaults.baseURL;

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const unwrapResponse = (response) => response.data;

export const api = {
  login: (credentials) => http.post("/auth/login", credentials).then(unwrapResponse),
  campaigns: () => http.get("/campaigns").then(unwrapResponse),
  createCampaign: (campaignDraft) => http.post("/campaigns", campaignDraft).then(unwrapResponse),
  updateCampaignStatus: (campaignId, status) => http.patch(`/campaigns/${campaignId}/status`, null, { params: { status } }).then(unwrapResponse),
  createDonation: (donationDraft) => http.post("/donations", donationDraft).then(unwrapResponse),
  donors: (searchTerm) => http.get("/donors", { params: { q: searchTerm } }).then(unwrapResponse),
  summary: () => http.get("/reports/summary").then(unwrapResponse),
  payouts: () => http.get("/admin/payouts").then(unwrapResponse),
  approvePayout: (payoutId) => http.patch(`/admin/payouts/${payoutId}/approve`).then(unwrapResponse)
};
