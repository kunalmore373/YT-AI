import axios from 'axios';

export async function register(username, email, password) {

    try {
        const response = await axios.post("https://localhost:3000/api/auth/register", {
            username, email, password
        }, {
            withCredentials: true
        })

        
    }
    catch (error) {
        console.error("Error during registration:", error);
        throw error;
    }
} 