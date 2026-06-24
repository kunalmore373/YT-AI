import React from 'react'
import '../css/login.css'
import { useNavigate, Link } from 'react-router'

const login = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address" required />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter password" required />
                </div>
                <button className='login-button' type="submit">Login</button>
            </form>

            <p>Don't have an account? <Link className='link' to="/register">Register</Link></p>
        </div>
    </main>
  )
}

export default login
