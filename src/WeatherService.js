import axios from 'axios';

const API_KEY = 'ea78c9a8bc6e8cdc6f7039ae3c8d2195';
const BASE_URL = 'http://api.weatherstack.com';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    access_key: API_KEY,
  },
});

export const getWeather = async (query, units = 'm') => {
  try {
    const response = await weatherApi.get('/current', {
      params: { query, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getForecast = async (query, days = 7, units = 'm') => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: { query, forecast_days: days, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

export const getHistorical = async (query, date, units = 'm') => {
  try {
    const response = await weatherApi.get('/historical', {
      params: { query, historical_date: date, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching historical weather:', error);
    throw error;
  }
};

export const getMarine = async (query, units = 'm') => {
  try {
    const response = await weatherApi.get('/marine', {
      params: { query, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching marine weather:', error);
    throw error;
  }
};

export default {
  getWeather,
  getForecast,
  getHistorical,
  getMarine,
};
