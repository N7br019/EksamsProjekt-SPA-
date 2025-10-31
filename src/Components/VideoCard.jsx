import React, { useEffect, useState } from 'react'
import { getVideos } from '../Api/api';
import "../Components/Style/VideoCardCom.scss"

const VideoCard = () => {


    const [videos, setVideos] = useState([]);
    

//Api Kald til at hente videos
   useEffect(() => {
    getVideos()
    .then(res => {
      console.log(res.data);
      setVideos(res.data);
      
    })
    .catch(err => console.error("Fejl:", err));
  }, [])

  return (
    <>
          {videos &&
            <section className='videoSection'>
            
                {/* <div className='videoCard'>
                <video controls src={`http://localhost:3001/assets/video/${videos[0]?.url}`} ></video>
                <p>{videos[1]?.title}</p>
                <p className='polvidP'>{videos[1]?.description}</p>
                <p><span></span></p>
              </div> */}

              <div className='videoCard'>
                <section className='videoCardVid'>
                    <video controls src={`http://localhost:3001/assets/video/${videos[0]?.url}`}></video>
                </section>
                <div className='cardContent'>
                    <div>
                        <h3>{videos[0]?.title}</h3>
                        <p>{videos[0]?.description}</p>
                        <p><span>Nyheder</span> | 4 dage siden</p>
                    </div>
                   
                </div>
              </div>

              <div className='videoCard'>
                <section className='videoCardVid'>
                    <video controls src={`http://localhost:3001/assets/video/${videos[1]?.url}`}></video>
                </section>
                <div className='cardContent'>
                    <div>
                        <h3>{videos[1]?.title}</h3>
                        <p>{videos[1]?.description}</p>
                        <p><span>Nyheder</span> | 88 dage siden</p>
                    </div>
                   
                </div>
              </div>

              <div className='videoCard'>
                <section className='videoCardVid'>
                    <video controls src={`http://localhost:3001/assets/video/${videos[2]?.url}`}></video>
                </section>
                <div className='cardContent'>
                    <div>
                        <h3>{videos[2]?.title}</h3>
                        <p>{videos[2]?.description}</p>
                        <p><span>Nyheder</span> | 12 minutter siden</p>
                    </div>
                    
                </div>
              </div>
            
          </section>
          }
          </>
  )
}

export default VideoCard;