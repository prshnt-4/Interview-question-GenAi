import React from 'react'
import "../authForm.scss"
import { Navigate, Link } from 'react-router'

const Login = () => {

    const handleSubmit = (e)=>{
        e.preventDefault()
    }


    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="email" placeholder='Enter email' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='Enter your Password' />

                        <button className='button primary-button'   > Login</button>
                    </div>

                    



                </form>

                <p>Don't have an account? <Link to={'/register'}>Register</Link></p>
            </div>

        </main>
    )
}

export default Login
