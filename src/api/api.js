import axios from 'axios';

// Create an instance so you don't have to type the full URL every time
const API = axios.create({
    baseURL: "http://localhost:4000/api/students",
});

// Function 1: Register
// This implicitly returns the promise so 'await' works in your component
export const registerStudent = (data) => API.post('/register', data);

// Function 2: Login
export const loginStudent = (data) => API.post('/login', data);