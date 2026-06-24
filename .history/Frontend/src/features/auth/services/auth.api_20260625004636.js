import axios from 'axios';

export async function register(username, email, password) {

    try {
        axios.post("https://localhost:3000/api/auth/register", {
            username, email, password
        }, {
            withCredentials: true
        })
    }
    
} 