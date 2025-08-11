import axios from 'axios';

const API_BASE_URL = 'https://api.churchwebsite.com'; // Replace with your actual API base URL

export const fetchSermons = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/sermons`);
        return response.data;
    } catch (error) {
        console.error('Error fetching sermons:', error);
        throw error;
    }
};

export const fetchEvents = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/events`);
        return response.data;
    } catch (error) {
        console.error('Error fetching events:', error);
        throw error;
    }
};

export const fetchContactInfo = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/contact`);
        return response.data;
    } catch (error) {
        console.error('Error fetching contact information:', error);
        throw error;
    }
};