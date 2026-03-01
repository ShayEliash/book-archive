import axios from "axios";

export const axiosClient = axios.create({
    baseURL: "https://699c48e4110b5b738cc24028.mockapi.io/api",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});