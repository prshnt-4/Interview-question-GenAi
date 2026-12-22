import React from 'react'
import { useNavigate,Link } from 'react-router'

const Register = () => {

  const navigate = useNavigate()

  const handleSubmit = (e)=>{
        e.preventDefault()
    }


  return (
    <main>
            <div className="form-container">
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">

                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" className="username" placeholder='Enter username' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="email" placeholder='Enter email' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='Enter your Password' />

                        <button className='button primary-button'   > Register</button>
                    </div>

                    



                </form>

                <p>Already have an account? <Link to={'/login'}>Login</Link></p>
            </div>

        </main>
  )
}

export default Register
