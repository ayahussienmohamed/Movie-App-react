// src/AxiosInstance/axiosInstance.js
import axios from "axios";
import MyStore from "../Redux/Store";
import { LoaderAction } from "../Redux/Action/LoaderAction";

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

axiosInstance.interceptors.request.use(
  function (config) {
    MyStore.dispatch(LoaderAction(true));

     config.params = {
      ...config.params,
      api_key: "a18352536f548801eff51efc49355dd1",
    };

     config.headers["Authorization"] = "Bearer 123456789";

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  function (response) {
    MyStore.dispatch(LoaderAction(false));
    return response;
  },
  function (error) {
    MyStore.dispatch(LoaderAction(false));
    return Promise.reject(error);
  }
);
