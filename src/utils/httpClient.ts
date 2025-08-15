import axios from "axios";

export const httpClient=axios.create({
  baseURL: 'https://api.openbrewerydb.org/v1',
  timeout: 1000,
});