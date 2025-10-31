import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { getPodcastById } from '../Api/api';

const Read = () => {
 const [data, setData] = useState({});
 const {id} = useParams();
    useEffect(() => {
      getPodcastById(id)
      .then(res => setData(res.data))
      .catch(err => console.log(err));
      
    }, [id])
  

  return (
    <>
    {data && 
      <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
        <div className='2-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
            <h3>Detail of Podcast</h3>
            <div className='mb-2'>
                <strong>Headline: {data.headline}</strong>
            </div>
            <div className='mb-2'>
                <strong>Info: {data.info}</strong>
            </div>
            <div className='mb-3'>
                <strong>Length: {data.length}</strong>
            </div>
            <Link to={`admin/update/${id}`} className="btn btn-success">Edit</Link>
            <Link to="/" className="btn btn-primary ms-3">Back</Link>
        </div>
    </div>
    }
    
    </>
    
  )
}

export default Read