import React, { useEffect, useState } from 'react'
import VejrCom from '../Components/VejrCom';
import { getAllArticle, getArticle } from '../Api/api';
import "../Components/Style/VejrSideStyle.scss"

const VejrSide = () => {
    const [article, setArticle] = useState([]);
    const [allArticle, setAllArticle] = useState([]);
  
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


  return (
    <div className='container'>

    {allArticle &&
        <>

              <div className='herohead'>
        <div>
          <h2>{allArticle[0]?.title}</h2>
          <p><span>Nyheder</span> | {new Date(allArticle[0]?.date).toLocaleDateString()}</p>
        </div>
         
      </div>
     
    {/* Hero LandingPage */}  
    <section className='heroCon'>
      {/* <h2>{article[0]?.title}</h2> */}
      <img id='heroimg' className='imgsize' src={`http://localhost:3001/assets/images/${allArticle[23]?.content[2]?.url}`} alt={allArticle[0]?.content[2]?.altText} />

      <div className='heroConSmall'>
        <img id='dnaimg' className='imgsize' src={`http://localhost:3001/assets/images/${allArticle[21]?.content[2]?.url}`} alt={allArticle[1]?.content[2]?.altText} />    
        <h3 id='dnaHead'>{allArticle[1]?.title}</h3>
        <p id='dnaText'>{allArticle[1]?.content[0]?.text}</p>
        {/* <p><span>Nyheder</span> | {new Date(allArticle[1]?.date).toLocaleDateString()}</p> */}

        <img id='howoimg' className='imgsize' src={`http://localhost:3001/assets/images/weather_3.jpg`} alt={allArticle[2]?.content[2]?.altText} />
        <h3 id='howoHead'>{allArticle[2]?.title}</h3>
        <p id='howoText' >{allArticle[2]?.content[0]?.text}</p>
        {/* <p><span>Nyheder</span> | {new Date(allArticle[1]?.date).toLocaleDateString()}</p> */}
      </div>
      
    </section>


          <VejrCom></VejrCom>

          <h2 className='videohead'>Video</h2>
          <section className='videoCon'>
            <figure className='videoFig1'>
              <img src={`http://localhost:3001/assets/images/${allArticle[25]?.content[2]?.url}`} alt="" />
              <h3>Lorem ipsum dolor sit amet consectetur.</h3>
              <div><p>Lorem ipsum dolor sit amet.</p></div>
              <p><span>Nyheder</span> | {new Date(allArticle[3]?.date).toLocaleDateString()}</p>
            </figure>
          
            <figure className='videoFig2'>
              <img src={`http://localhost:3001/assets/images/${allArticle [25]?.content[2]?.url}`} alt="" />
              <h3>Lorem ipsum dolor sit amet consectetur.</h3>
              <div><p>Lorem ipsum dolor sit amet.</p></div>
              <p><span>Nyheder</span> | {new Date(allArticle[3]?.date).toLocaleDateString()}</p>
            </figure>
          
          </section>

        
        </>
        


    }

    </div>
  )
}

export default VejrSide;