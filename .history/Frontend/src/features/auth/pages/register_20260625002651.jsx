import React from 'react'
import {useNavigate , Link} from 'react-router'
import '<div styleName={} />
<css />
<register></register>.css'

const register = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
  }

  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address" required />
                </div>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" placeholder="Enter username" required />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter password" required />
                </div>
                <button className='login-button' type="submit">Register</button>
            </form>

            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </main>
  )
}

export default register
