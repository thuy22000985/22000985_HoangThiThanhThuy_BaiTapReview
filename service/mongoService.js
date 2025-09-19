import axios from "axios";

const API_URL = "http://10.0.2.2:4000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default {

  list: async () => {
    const res = await api.get("/medicines");
    return res.data;
  },

  create: async (medicine) => {
    const res = await api.post("/medicines", medicine);
    return res.data;
  },

  update: async (id, medicine) => {
    const res = await api.put(`/medicines/${id}`, medicine);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/medicines/${id}`);
    return res.data;
  },
};
