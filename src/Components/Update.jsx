import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getPodcastById } from '../Api/api';



const Update = () => {
    
const [values, setValues] = useState({
    headline: '',
    info:'',
    length: '',
    podcast: '',
    thumbnail: '',
    releasedata: '',
})

//const [data, setData] = useState([]);
 const [data, setData] = useState({});
  const {id} = useParams();
     useEffect(() => {
       getPodcastById(id)
       .then(res => setData(res.data))
       .catch(err => console.log(err));
       
     }, [id])

    const navigate = useNavigate();
    const handleUpdate = (event) => {  
        event.preventDefault();
        axios.put("http://localhost:3001/podcast/" + id, values)
        .then(res => {
            console.log(res);
            navigate("/");
        })
        .catch(err => console.log(err));
    }

  return (
   <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
        <div className='w-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
            <h1>Edit a User</h1>
            <form onSubmit={handleUpdate}>
  <div className='mb-2'>
    <label htmlFor='headline'>Headline:</label>
    <input
      type='text'
      name='headline'
      className='form-control'
      placeholder='Enter headline'
      value={values.headline}
      onChange={e => setValues({ ...values, headline: e.target.value })}
    />
  </div>

  <div className='mb-2'>
    <label htmlFor='info'>Info:</label>
    <input
      type='text'
      name='info'
      className='form-control'
      placeholder='Enter info'
      value={values.info}
      onChange={e => setValues({ ...values, info: e.target.value })}
    />
  </div>

  <div className='mb-2'>
    <label htmlFor='length'>Length:</label>
    <input
      type='text'
      name='length'
      className='form-control'
      placeholder='Enter length'
      value={values.length}
      onChange={e => setValues({ ...values, length: e.target.value })}
    />
  </div>

  <div className='mb-2'>
    <label htmlFor='podcast'>Podcast File URL:</label>
    <input
      type='text'
      name='podcast'
      className='form-control'
      placeholder='Enter podcast file URL'
      value={values.podcast}
      onChange={e => setValues({ ...values, podcast: e.target.value })}
    />
  </div>

  <div className='mb-2'>
    <label htmlFor='thumbnail'>Thumbnail URL:</label>
    <input
      type='text'
      name='thumbnail'
      className='form-control'
      placeholder='Enter thumbnail URL'
      value={values.thumbnail}
      onChange={e => setValues({ ...values, thumbnail: e.target.value })}
    />
  </div>

  <div className='mb-3'>
    <label htmlFor='releasedata'>Release Date:</label>
    <input
      type='date'
      name='releasedata'
      className='form-control'
      value={values.releasedata}
      onChange={e => setValues({ ...values, releasedata: e.target.value })}
    />
  </div>

  <button className='btn btn-success'>Update</button>
  <Link to='/admin' className='btn btn-primary ms-3'>Back</Link>
</form>
        </div>
    </div>
  )
}

export default Update