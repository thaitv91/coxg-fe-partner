import axiosClient from "./axiosClient";

const API = {
  getListAccount: (params: {}) => {
    const url = 'api/accounts';
    return axiosClient.get(url, {params})
  },

  getAccountStat: (params: {}) => {
    const url = 'api//partner/stat';
    return axiosClient.get(url, {params})
  }
};
export default API;
