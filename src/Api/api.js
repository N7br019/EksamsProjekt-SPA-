import axios from 'axios';
import React from 'react'

const api = axios.create({
baseURL: "http://localhost:3001",
withCredentials: true,
});

const apiWeather = axios.create({
baseURL: "https://api.openweathermap.org/",
});

const apiKey = "982110296c0f92733890c593736a17e9";


export const getAllArticle = () => api.get("/article");
export const getArticle = () => api.get("/article/landingpage");

export const getArticleId = (slug) => api.get(`/article/slug/${slug}`)

export const getSectionNews = () => api.get("/article/section/nyheder");

export const getPodcast = () => api.get("/podcast");
export const getPodcastById = (id) => api.get(`/podcast/${id}`);
export const getVideos = () => api.get("/video");


export const getWeather = (city) => apiWeather.get(`/data/2.5/weather`, 
    {
    params: {q: city, units: "metric", lang: "da", appid: apiKey},
    });

export default api;