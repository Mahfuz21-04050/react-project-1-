import React, { useEffect, useState } from 'react'
import './User.css'
import axios from 'axios';
import { Link } from 'react-router-dom';



const User = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/user');
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
   
    
    fetchUsers();
  }, []);

   const DeleteUser = async (userId) => {
      try {
        await axios.delete(`http://localhost:8000/api/userdelete/${userId}`);
        setUsers(users.filter(user => user._id !== userId));
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    };

  return (
    <div className='userTable'>
      <Link to="/add" className='btn btn-primary mb-3'>Add User<i className="fa-solid fa-plus"></i></Link>

      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td className='actionBtn'>
                <Link to={`/update/${user._id}`} className='btn btn-info me-2'>
                  <i className="fa-solid fa-pen-to-square"></i>
                </Link>

                <button className='btn btn-danger' onClick={() => DeleteUser(user._id)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  )
}

export default User
