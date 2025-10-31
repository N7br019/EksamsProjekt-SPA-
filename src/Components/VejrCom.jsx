import React, { useEffect, useState } from 'react'
import "../Components/Style/WeatherComStyle.scss"
import { getAllArticle, getArticle, getWeather } from '../Api/api';


const VejrCom = () => {
  const [article, setArticle] = useState([]);
  const [allArticle, setAllArticle] = useState([]);


  const [weather, setWeather] = useState([]);
  const [city, setCity] = useState("Grenaa");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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


    useEffect(() => {
      const fetchWeather = async () => {
        try {
          setIsLoading(true);
          const response = await getWeather(city);
          console.log(response.data);
          setWeather(response.data);
          setError(null);
        } catch (err) {
          console.error(err);
          setError("Fejl kunne ikke finde ud af om det skal regne!");
        } finally {
          setIsLoading(false);
        }
      }

      fetchWeather();
    }, [city])
    
    if(isLoading) return;
    if(error) return <p>{error}</p>;

  return (
    <>
    {article && 
      <div className='container'>

        <div className='weatherComCont'>
          <div className='box1'>
            {weather &&
            <div>
              <h3>{weather.name}</h3>
              <p>{new Date(weather.dt).toLocaleDateString()}</p>
              <div>
                <p>{weather.main.temp} deg</p>
                <h6>{weather.weather[0].description}</h6>
                <img src={weather.weather[0].icon} alt="" />
              </div>

            </div>
            }
          </div>
          <div className='box2'>2</div> 
          <div className='box3'>3</div> 
          <div className='box4'>4</div> 
          <div className='box5'>5</div>
          <div className='box6'>6</div>            
        </div>

      </div>
    }
    
    </>
    


  )
}

export default VejrCom;