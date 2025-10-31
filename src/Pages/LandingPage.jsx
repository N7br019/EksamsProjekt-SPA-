import React from 'react'
import { getAllArticle, getArticle, getArticleId, getVideos } from '../Api/api';
import { useState, useEffect } from 'react';
import PodcastCom from "../Components/PodcastCom";
import "../Components/Style/LandingPage.scss";
import VideoCard from '../Components/VideoCard';
import { Link } from 'react-router-dom';

const LandingPage = () => {

const [article, setArticle] = useState([]);

const [dataId, setDataId] = useState([]);

const [allArticle, setAllArticle] = useState([]);

const [videos, setVideos] = useState([]);


  //Api Kald til at hente al articleData på landingPage
  useEffect(() => {
    getArticle()
    .then(res => {
      console.log(res.data);
      setArticle(res.data);
      
    })
    .catch(err => console.error("Fejl:", err));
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
   

  {article &&
  
    <div className='container'>
      <div className='herohead'>
        <div>
          <h2>{article[0]?.title}</h2>
          <p><span>Nyheder</span> | {new Date(allArticle[0]?.date).toLocaleDateString()}</p>
        </div>
         
      </div>
     
    {/* Hero LandingPage */}  
    <section className='heroCon'>
      {/* <h2>{article[0]?.title}</h2> */}
      <Link to={`/article/slug/${article[0]?.slug}`} id='heroimg' >
      <img className='imgsize' src={`http://localhost:3001/assets/images/${article[0]?.content[2]?.url}`} alt={article[0]?.content[2]?.altText} />
      
      </Link>

      <div className='heroConSmall'>
        <Link to={`/article/slug/${article[1]?.slug}`} id='dnaimg'>
          <img className='imgsize' src={`http://localhost:3001/assets/images/${article[1]?.content[2]?.url}`} alt="" />    
        </Link>
        <h3 id='dnaHead'>{article[1]?.title}</h3>
        <p id='dnaText'>{article[1]?.content[0]?.text}</p>
        {/* <p><span>Nyheder</span> | {new Date(allArticle[1]?.date).toLocaleDateString()}</p> */}

        <Link to={`/article/slug/${article[2]?.slug}`} id='howoimg'>
          <img  className='imgsize' src={`http://localhost:3001/assets/images/${article[2]?.content[2]?.url}`} alt="" />
        </Link>
        <h3 id='howoHead'>{article[2]?.title}</h3>
        <p id='howoText' >{article[2]?.content[0]?.text}</p>
        {/* <p><span>Nyheder</span> | {new Date(allArticle[1]?.date).toLocaleDateString()}</p> */}
      </div>
      
    </section>


    {/* PolitikNyheder */}
    <section className='politicsCon'>
      <figure className='poliFig1'>
        <Link to={`/article/slug/${article[3]?.slug}`}>
          <img src={`http://localhost:3001/assets/images/${article[3]?.content[2]?.url}`} alt="" />
        </Link>
        <div><p></p></div>
      </figure>
          
      <figure className='poliFig2'>
        <Link to={`/article/slug/${article[4]?.slug}`}>
          <img src={`http://localhost:3001/assets/images/${article[4]?.content[2]?.url}`} alt="" />
        </Link>
        <div><p></p></div>
      </figure>
          
    </section>
    

    {/* //Seneste Cards  */}
    <div className='latestHead'>
        <h2>Seneste</h2>
        <a href='/'>Vis Mere -></a>
    </div>
       
        <section className='latest'>
          {allArticle && 
            <>
            <div className='latestcard'>
              <Link to={`/article/slug/${allArticle[4]?.slug}`}>
                <img src={`http://localhost:3001/assets/images/political_3.jpg`} alt="" />
              </Link>
            <p>{article[0]?.content[0]?.text}</p>
            <p><span>Nyheder</span> | {new Date(allArticle[3]?.date).toLocaleDateString()}</p>
          </div>

          <div className='latestcard'>
            <Link to={`/article/slug/${allArticle[5]?.slug}`}>
              <img src={`http://localhost:3001/assets/images/political_6.jpg`} alt="" />
            </Link>
            <p>{article[1]?.content[0]?.text}</p>
            <p><span>Nyheder</span> | {new Date(allArticle[4]?.date).toLocaleDateString()}</p>
          </div>

          <div className='latestcard'>
            <Link to={`/article/slug/${allArticle[6]?.slug}`}>
              <img src={`http://localhost:3001/assets/images/${allArticle[6]?.content[2].url}`} alt="" /> 
            </Link>
            <p>{article[2]?.content[0]?.text}</p>
            <p><span>Nyheder</span> | {new Date(allArticle[5]?.date).toLocaleDateString()}</p>
          </div>

          <div className='latestcard'>
            <Link to={`/article/slug/${allArticle[7]?.slug}`}>
              <img src={`http://localhost:3001/assets/images/political_8.jpg`} alt="" />
            </Link>
            <p>{article[3]?.content[0]?.text}</p>
            <p><span>Nyheder</span> | {new Date(allArticle[6]?.date).toLocaleDateString()}</p>
          </div>
            </>
          }
          
          

        </section>
        

          {videos && 
          <>
          <div className='videoCardCon' >
            <VideoCard/>
            <section className='videoCardBig'>
              <video controls src={`http://localhost:3001/assets/video/${videos[3]?.url}`} alt="" />
            <div className='vidContent'>
              <div>
                <h2>{videos[3]?.title}</h2>
                <p>{videos[3]?.description}</p>
                <p><span>Nyheder</span> | 56 minutter siden</p>
              </div>
            </div>
            </section>
          </div>
          
          
          </>

          }

        <PodcastCom/>
        
    </div>
  }

    </>

  )
}

export default LandingPage;