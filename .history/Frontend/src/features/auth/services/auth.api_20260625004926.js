import axios from 'axios';

export async function register(username, email, password) {

    try {
        const response = await axios.post("https://localhost:3000/api/auth/register", {
            username, email, password
        }, {
            withCredentials: true
        })

        return response.data; // Return the response data from the server
    }
    catch (error) {
        console.error("Error during registration:", error);
        throw error;
    }
} 

export async function login(email, password) {
    try {
        const response = await axios.post("https://localhost:3000/api/auth/login", {
            email, password
        }, {
            withCredentials: true
        })  

        return response.data; // Return the response data from the server
    }
    catch (error) {
        console.error("Error during login:", error);
        throw error;
    }
}

export async function logout() {
    try {
        const response = await axios.post("https://localhost:3000/api/auth/logout", {}, {
            withCredentials: true
        });

        return response.data; // Return the response data from the server
    }
    catch (error) {
        console.error("Error during logout:", error);
        throw error;
    }
}

export async function getCurrentUser() {
    try {
        const response = await axios.get("https://localhost:3000/api/auth/current-user", {
            withCredentials: true
        });

        return response.data; // Return the response data from the server
    }   

    catch (error) {
        console.error("Error fetching current user:", error);
        throw error;
    }
}