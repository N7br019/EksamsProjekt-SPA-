import React, { useEffect, useState } from 'react'
import { getPodcast } from '../Api/api';
import "../Components/Style/PodcastCom.scss"


const PodcastCom = () => {
  const [podcast, setPodcast] = useState([]);
    const [slideIndex, setSlideIndex] = useState(0);

    //Api useEffect
    useEffect(() => {
        getPodcast()
        .then(res => {
            setPodcast(res.data);
        })
        .catch(err => console.error("Fejl:", err));
    }, []);


    //Slider useEffect
  // useEffect(() => {
  //   if(podcast.length === 0) return;

  //   const interval = setInterval(() => {
  //       setSlideIndex((prev) => (prev + 1) % podcast.length);
  //   }, 5000);

  //   return () => clearInterval(interval);
  // }, [podcast]);

  const goToSlide = (index) => setSlideIndex(index);

  if(podcast.length === 0) return <p>Indlæser podcasts...</p>

  return (
    <>
    <div className='podcastHead'>
      <h3>Podcast</h3>
      <a href='/podcastside'>Vis Mere -></a>
    </div>

    <div className="testimonial-slider">
      

      {podcast.map((pod, index) => (
        <div
          key={pod.id || index} 
          className={`testimonial-slide ${
            index === slideIndex ? "active" : ""
          }`}
        >
          {/* <p>{rec.content}</p> */}
          <img src={`http://localhost:3001/assets/podcast/${pod.thumbnail}`} alt="" />
          <h3>
            {pod.headline} <span>{pod.info}</span>
          </h3>
          <audio controls src={`http://localhost:3001/assets/podcast/${pod.podcast}`} alt={pod.headline} />
        </div>
      ))}

      <div className="dots">
        {podcast.map((_, index) => (
          <span
            key={index}
            className={slideIndex === index ? "active" : ""}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
    
    </>
  );
}

export default PodcastCom;