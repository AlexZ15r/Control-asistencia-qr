import axios from "axios";

export default axios.create({
  baseURL: "http://172.31.15.28:3000/api",
});
