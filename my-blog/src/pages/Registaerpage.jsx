import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Blogpage from './Blogpage';
import './Registerpage.css';

function Registerpage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }
    else if (!/^[a-zA-Z\s]+$/.test(name)) {
      newErrors.name = 'Name can only contain letters and spaces';}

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

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const res = await axios.post("http://localhost:5000/api/Auth/register", {
          name,
          email,
          password,
        });

        alert(res.data.message || "Registration Successful!");
        navigate('/Blogpage'); // After registration, go to login page

      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Error registering user");
      }
    }
  };


  const handleCancel = () => {
    
   setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    navigate('/Homepage'); // Optional: go back to home or any page
  };


  return (
    <div className="grid-container">
      <div className="right-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Register</h2>
          <label>Full Name</label>
          <input  type="text" placeholder="Full Name"  value={name} onChange={(e)=>setName(e.target.value )}/>
          {errors.name && <p className="error">{errors.name}</p>}


          <label>Email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}

          <button type="submit">Submit</button>
          <button type="cancel"
           onClick={handleCancel}>Cancel </button>
        </form>
      </div>
    </div>
  );
}

export default Registerpage;
