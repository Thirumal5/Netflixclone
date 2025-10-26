import React, { useEffect, useState ,useRef} from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';


 


export default function TitleCards({title,category}) {

    const[Moviesdata,SetMoviesdata]=useState([]);
    const cardsref=useRef(null)
    
    const handleWheel=(e)=>{
       e.preventDefault();
      cardsref.current.scrollLeft+=e.deltaY;
    }
    useEffect(() => {
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OTQ4YmI1NDE1NzJkZmQxMGE2ZjI0NjVlMDljMzk2NyIsIm5iZiI6MTc1NTg3MDI2Ni4xOTM5OTk4LCJzdWIiOiI2OGE4NzQzYTU4OGVkNzUyYzRlZDE5NzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.rXJYiaCoKNqoOSaUHbo-hXlixNs-HYPYBi-M1MnoLuM'
  }
};

fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => SetMoviesdata(res.results))
  .catch(err => console.error(err));
}, [category]);

   

  return (
    <div className="TitleCards mt-20 mb-20 px-8">
      <h2 className="text-white text-2xl font-semibold mb-4">
        {title}
      </h2>

      
      <div className="flex overflow-x-scroll scrollbar-hide space-x-4 " ref={cardsref} onWheel={handleWheel}>
        {Moviesdata.map((card) => (
          <Link key={card.id}  to={`/player/${card.id}`}>
          <div
            
           className="min-w-[300px] cursor-pointer transition-transform duration-300 hover:scale-105"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500/${card.poster_path}`}
              alt={card.title}
              className="rounded-lg w-full h-[170px] object-cover"
            />
            <h3 className="text-white mt-2 text-sm md:text-base text-center">
              {card.title}
            </h3>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
