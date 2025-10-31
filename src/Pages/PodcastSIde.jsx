import React, { useEffect, useState } from 'react'
import { getAllArticle, getPodcast } from '../Api/api';
import "../Components/Style/PodcastStyle.scss";

const PodcastSIde = () => {
  const [podcast, setPodcast] = useState([]);

  const [allArticle, setAllArticle] = useState([]);

  useEffect(() => {
    getPodcast()
    .then(res => {
      console.log(res.data);
      setPodcast(res.data);
    })
    .catch(err => console.error("Fejl:", err)) 
  }, [])

  
    //Api Kald til at hente al articleData
     useEffect(() => {
      getAllArticle()
      .then(res => {
        console.log(res.data);
        setAllArticle(res.data);
        
      })
      .catch(err => console.error("Fejl:", err));
    }, [])
  

  return (
    <>
    <div className='container'>
      <div className='podcastHero'>
        <img src={`http://localhost:3001/assets/images/podcast_1.jpg`} alt="Podcast_1.jpg" />
        <div className='podcastBox'><p>Ventrioibus Suvialast Nonnati Crin?</p></div>
      </div>

      {podcast && podcast.map((pod, index) => (
        <div className='podcastCardCon'>
          <div className='podcastCard'>
            <img src={`http://localhost:3001/assets/podcast/${pod.thumbnail}`} alt={pod.thumbnail} />
              <div className='podcastTextCon'>
                <div>
                   <h3>{pod.headline}</h3>
                   <p>{pod.info}</p>
                </div>
                 
                  {/* <p><b>Length:</b> {pod.length} min</p>
                  <p><b>Released:</b> {new Date(pod.releaseDate).toLocaleDateString()}</p> */}
                  <div>
                  <audio controls src={`http://localhost:3001/assets/podcast/${pod.podcast}`}></audio>
              </div>
              </div>
                
              
              <div className='podcastText'>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique deserunt iure asperiores amet repellat numquam laboriosam, libero distinctio error tempora! Lorem ipsum dolor sit amet, consectetur adipisicing elit. </p>

                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique deserunt iure asperiores amet repellat numquam laboriosam, libero distinctio error tempora! Lorem ipsum dolor sit amet, consectetur adipisicing elit. </p>
              </div>
          </div>
        </div>
        
      ))
        
      }

    </div>
    
    </>
  )
}

export default PodcastSIde;