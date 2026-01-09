import React, { useState } from 'react'
import './Adduser.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast';

const Adduser = () => {
  const initialUser = {
    name: "",
    email: "",
    address: "",
    password: ""
  };

  const [user, setUser] = useState(initialUser);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);

    axios.post('http://localhost:8000/api/users', user)
      .then(response => {
        console.log('User added successfully:', response.data);
        toast.success("User added successfully!", { position: 'top-right' });
        setUser(initialUser); // form clear
      })
      .catch(error => {
        console.error('Error adding user:', error);
        toast.error("Error adding user!", { position: 'top-right' });
      });
  };

  return (
    <div className='adduser'>
      <Link to="/" className='btn btn-secondary mb-3'>
        <i className="fa-solid fa-arrow-left"></i> Back
      </Link>

      <h1>Add New User</h1>

      <form className='userForm' onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            placeholder="Enter Name"
            value={user.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label">Address</label>
          <input
            type="text"
            className="form-control"
            id="address"
            name="address"
            placeholder="Enter Address"
            value={user.address}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}

export default Adduser
