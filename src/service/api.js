import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

// Request interceptor for auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchCourses = async () => await API.get("/courses");
export const fetchCourseBySlug = async (slug) =>
  await API.get(`/courses/${slug}`);
export const createCourse = async (courseData) =>
  await API.post("/courses", courseData);
