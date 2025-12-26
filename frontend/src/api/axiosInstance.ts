import axios from "axios";
import { useAuthStore } from "../stores/useAuthStore";

export const axiosInstance = axios.create({
  baseURL: "http://113.198.66.75:10121", 
  withCredentials: true, 
});

// 1. 요청 인터셉터: 모든 요청에 Access Token 부착
axiosInstance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 2. 응답 인터셉터: 401(토큰 만료) 에러 발생 시 처리
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // 401 에러이고 재시도한 적이 없을 때 (토큰 만료 상황)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // /token 엔드포인트로 새 액세스 토큰 요청
        const res = await axiosInstance.post("/token");
        const { accessToken, user } = res.data;

        // Zustand 상태 업데이트
        useAuthStore.getState().setAuth(user, accessToken);

        // 새 토큰으로 기존 요청 재시도
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // 리프레시 토큰도 만료되었다면 로그아웃 처리
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);