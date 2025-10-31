import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Create = () => {
  const [values, setValues] = useState({
    headline: '',
    info: '',
    length: '',
    podcast: '',
    releaseDate: ''
  });

  const [thumbnail, setThumbnail] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append('headline', values.headline);
    formData.append('info', values.info);
    formData.append('length', values.length);
    formData.append('podcast', values.podcast);
    formData.append('releaseDate', values.releaseDate);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      const res = await axios.post("http://localhost:3001/podcast/add", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log(res.data);
      navigate('/admin');
    } catch (err) {
      if (err.response) {
        console.error('Server error:', err.response.data);
      } else {
        console.error('Axios error:', err.message);
      }
    }
  }

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
      <div className='w-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
        <h1>Add a Podcast</h1>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className='mb-2'>
            <label>Headline:</label>
            <input
              type="text"
              className='form-control'
              placeholder='Enter headline'
              value={values.headline}
              onChange={e => setValues({ ...values, headline: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label>Info:</label>
            <input
              type="text"
              className='form-control'
              placeholder='Enter info'
              value={values.info}
              onChange={e => setValues({ ...values, info: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label>Length (min):</label>
            <input
              type="number"
              className='form-control'
              placeholder='Enter length'
              value={values.length}
              onChange={e => setValues({ ...values, length: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label>Podcast URL:</label>
            <input
              type="text"
              className='form-control'
              placeholder='Enter podcast URL'
              value={values.podcast}
              onChange={e => setValues({ ...values, podcast: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label>Thumbnail Image:</label>
            <input
              type="file"
              accept="image/*"
              className='form-control'
              onChange={e => setThumbnail(e.target.files[0])}
            />
          </div>

          <div className='mb-3'>
            <label>Release Date:</label>
            <input
              type="date"
              className='form-control'
              value={values.releaseDate}
              onChange={e => setValues({ ...values, releaseDate: e.target.value })}
            />
          </div>

          <button className='btn btn-success'>Submit</button>
          <Link to="/admin" className="btn btn-primary ms-3">Back</Link>
        </form>
      </div>
    </div>
  )
}

export default Create;
