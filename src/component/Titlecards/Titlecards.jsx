import React, { useEffect, useState } from 'react'
import './Titlecards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'



const Titlecards = ({title,category}) => {

  const[apiData,setApiData]=useState([])

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5OWUxOWE2YTM0ZjZjMWRiYWViOWIyNzU4M2RhNDEwOCIsIm5iZiI6MTc0NTQzMTA3OC43NTgwMDAxLCJzdWIiOiI2ODA5MmEyNjI3MWVjYjNhZTA4OWY5YzciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.YdTTKQrBuqR3sHgE1JszC5_skddpgTcXqM-hhHFCFAU'
    }
  };
  
 useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`
    , options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
 },[])

//   const cardsRef=useRef();

// const handleWheel=(event)=>{
//       event.preventDefault();
//       cardsRef.current.scrollLeft += event.deltaY 
// }

// useEffect(()=>{
//   cardsRef.current.addEventListener('wheel',handleWheel)
// },[])
  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" > 
         {/* ref={cardsRef} inside  card list bracket for scrolling */}
        {apiData.map((card, index)=>{
               return <Link to={`/player/${card.id}`} className='card' key={index}>
                <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
                <p>{card.original_title}</p>
               </Link>
        })}
      </div>
    </div>
  )
}

export default Titlecards