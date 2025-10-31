import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "../Components/Style/AdminStyle.scss";
import { getPodcast } from '../Api/api';
import axios from 'axios';



const Dash = () => {
  const navigate = useNavigate();

   const [podcast, setPodcast] = useState([]);
    useEffect(() => {
      getPodcast()
        .then(res => setPodcast(res.data))
        .catch(err => console.log(err));
    
    }, [])

const handleDelete = (id) => {
  if (!window.confirm("Would you like to delete this user?")) return;

  axios.delete(`http://localhost:3001/podcast/delete/${id}`)
    .then(() => {
      setPodcast(prev => prev.filter(pod => pod._id !== id));
    })
    .catch(err => console.log(err));
};

  // useEffect(() => {
  //   const loggedIn = localStorage.getItem("isLoggedIn");
  //   if (loggedIn !== "true") {
  //     navigate("/login"); // Send tilbage til login
  //   }
  // }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className='container'>
      <>
      <h1>Admin Dashboard</h1>
      <button className='logoutbtn' onClick={handleLogout}>Log ud</button>


      <div className='d-flex flex-column justify-content-center align-items-center bg-light vh-100'>
        <h1>List Users</h1>
        <div className='w-75 rounded bg-white border shadow p-4'>
            <div className='d-flex justify-content-end'>
                <Link to ="/admin/create" className='btn btn-success'>Add +</Link>
            </div>
            <table className='table table-striped'>
                {/* <thead>
                    <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>CallSign</th>
                    <th>Codec</th>
                    <th>Action</th>
                </tr>
                </thead> */}
                
                <tbody>
                    {
                        podcast.map((pod, i) => (
                          <>
                          <div key={i}>
                              <td>{pod.id}</td>
                              <td>{pod.headline}</td>
                              <td>{pod.info}</td>
                              <td>{pod.length} min</td>
                              <img src={`http://localhost:3001/assets/podcast/${pod.thumbnail}`}></img>
                              
                              <td>
                                  <Link to={`/admin/read/${pod._id}`} className='btn btn-sm btn-info me-2'>Read</Link>
                                  <Link to={`/admin/update/${pod._id}`} className='btn btn-sm btn-primary me-2'>Edit</Link>
                                  <button onClick={e => handleDelete(pod._id)} className='btn btn-sm btn-danger'>Delete</button>
                              </td>
                          </div>
                          <audio controls src={`http://localhost:3001/assets/podcast/${pod.podcast}`}></audio>
                          
                          </>
                        ))
                    }
                </tbody>
            </table>
        </div>
    </div>
      
      </>

    </div>
  );
};

export default Dash;
