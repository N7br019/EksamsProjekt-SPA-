import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { getArticleId } from '../Api/api';



const SubPage = () => {
    const {slug} = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        getArticleId(slug)
        .then(res => setData(res.data))
        .catch(err => console.error("Fejl:", err)); 
    
    }, [slug])

    if(!data) return <p>Loading...</p>;

  return (
    <>
    <div>SubPage</div>
    
    <div>
        <h3>{data.title}</h3>
        <p>{data.content[0].text}</p>
        <img src={`http://localhost:3001/assets/images/${data.content[2].url}`} alt="" />
    </div>
    </>

  )
}

export default SubPage;