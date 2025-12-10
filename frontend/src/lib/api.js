import axios from "axios";

axios.defaults.baseURL = "https://7x76lf-3001.csb.app"; // URL backend của bạn
axios.defaults.withCredentials = true; // gửi cookie connect.sid

export default axios;
