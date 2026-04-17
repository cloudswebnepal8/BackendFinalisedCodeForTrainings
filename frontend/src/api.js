import axios from "axios";

const API = "https://backend2-f845.onrender.com/api/auth";
// const API = "http://localhost:5000/api/auth";

export const signupUser = (data) => axios.post(`${API}/signup`, data);
export const loginUser = (data) => axios.post(`${API}/login`, data);