import React, { useState } from 'react';
import './Homepage.css';
import axios from 'axios';
import Registerpage from './Registaerpage';
import Blogpage from './Blogpage';
import { useNavigate } from 'react-router-dom';
import Allblogpage from './Allblogpage';

function Homepage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
   const [serverMessage, setServerMessage] = useState('');
const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      newErrors.email = 'Only valid @gmail.com addresses are allowed';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password)
    ) {
      newErrors.password =
        'Password must be at least 8 characters, include uppercase, lowercase, number & special character';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const res = await axios.post('http://localhost:5000/api/Login/myUser', {
          email,
          password
        });

        setServerMessage(res.data.message);

        // Save user in localStorage so Blog page can know who is logged in
        // localStorage.setItem('user', JSON.stringify(res.data.user));

       alert('Login successful!');
        navigate('/Blogpage'); 
      } catch (err) {
        setServerMessage(err.response?.data?.message || 'Login failed');
      }
    }
  };
      
  return (
    <div className="grid-container">
      <div className="left-panel">
        <h1>Welcome to My Blog</h1>
      </div>

      <div className="right-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="password"
            placeholder="Password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit"  >Login</button>
         
          <a href="/Registerpage" className="register-link">Don't have an account? Register</a>
          <a href="/Allblogpage" className="blog-link">Go to Blog</a>
        </form>
      </div>
    </div>
  );
}

export default Homepage;
