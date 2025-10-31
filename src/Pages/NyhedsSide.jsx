import React, { useEffect, useState } from 'react'
import { getSectionNews } from '../Api/api';
import "../Components/Style/NewsStyle.scss"


const NyhedsSide = () => {

const [news, setNews] = useState([]);

useEffect(() => {
  getSectionNews()
  .then(res => {
    console.log(res.data);
    setNews(res.data)
  })
  .catch(err => console.log("Fejl: ", err))
  
}, [])

console.log(news[0]?.content[2]?.url)

  return (
    <div className='container'>
        {news &&
            <>

            <h1>Seneste Nyt</h1>
                {news.map((news, index) => (
                    <div key={news.id || index} className='newsCard'>
                        <div className='newsCardContent'>
                            <h3 >{news.title}</h3>
                            <p>{news?.content[0].text}</p>
                            <p>{news?.content[1].contentbody[0].text}</p>
                            <p><span>{news?.articleCategory}</span> | {new Date(news?.publishedAt).toLocaleDateString()}</p>
                        </div>
                        <img src={`http://localhost:3001/assets/images/${news?.content[2]?.url}`} alt="" />
                    </div>
                ))

                }
            </>

        }
    </div>
  )
}

export default NyhedsSide;