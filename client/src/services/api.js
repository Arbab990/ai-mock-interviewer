import axios from 'axios';

// This points to your running backend
const API = axios.create({
    baseURL: 'http://localhost:5000/api', 
    timeout: 60000, 
});

// Updated: Now accepts 'limit' (number of questions)
export const fetchQuestions = async (role, type, limit) => {
    try {
        // Send role, type, AND limit to the backend
        const response = await API.post('/start-interview', { role, type, limit });
        return response.data.questions;
    } catch (error) {
        console.error("Error fetching questions:", error);
        throw error;
    }
};

export const submitInterview = async (answers, type) => {
    try {
        const response = await API.post('/submit-interview', { answers, type });
        return response.data;
    } catch (error) {
        console.error("Error submitting interview:", error);
        throw error;
    }
};