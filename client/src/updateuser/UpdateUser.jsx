import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UpdateUser = () => {
  const { id } = useParams();        // ✅ URL id
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: '',
    email: '',
    address: ''
  });

  // ✅ Load user by id
  useEffect(() => {
    axios.get(`http://localhost:8000/api/userbyid/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, [id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ✅ Update user
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8000/api/userupdate/${id}`, user)
      
    
    navigate('/');
  };

  return (
    <div className='adduser'>
      <Link to="/" className='btn btn-secondary mb-3'>
        <i className="fa-solid fa-arrow-left"></i> Back
      </Link>

      <h1>Update User</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={user.name}
          onChange={handleChange}
          placeholder="Name"
          className="form-control mb-2"
        />

        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          placeholder="Email"
          className="form-control mb-2"
        />

        <input
          type="text"
          name="address"
          value={user.address}
          onChange={handleChange}
          placeholder="Address"
          className="form-control mb-2"
        />

        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
};

export default UpdateUser;
