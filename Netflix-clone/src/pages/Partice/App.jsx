import React from "react";
import MovieCard from "./MovieCard";
import './Partice.css'
import poster  from'../Partice/dude.jpg'
import { useState } from "react";
export default function App()
{    
      const movies = [
    { 
      id: 1, 
      title: "Inception", 
      rating: "8.8", 
      poster: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_UF894,1000_QL80_.jpg" 
    },
    { 
      id: 2, 
      title: "Interstellar", 
      rating: "8.6", 
      poster: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF894,1000_QL80_.jpg" 
    },
    { 
      id: 3, 
      title: "The Dark Knight", 
      rating: "9.0", 
      poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg" 
    },
    { 
      id: 4, 
      title: "Tenet", 
      rating: "7.4", 
      poster: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_UF894,1000_QL80_.jpg" 
    },
    { 
      id: 5, 
      title: "Dunkirk", 
      rating: "7.8", 
      poster: "https://m.media-amazon.com/images/I/81Zq1QWwR-L._AC_UF894,1000_QL80_.jpg" 
    }
  ];


      const [liked,Setliked]=useState(Array(movies.length).fill(false))
       function togglelike(index)
       {
        const newLikes=[...liked]
        newLikes[index]=!newLikes[index]
        Setliked(newLikes)
       }
     

    return(
      <>
      {
      movies.map((movie,index)=>(
       <MovieCard like={liked[index]} key={movie.id} Setlike={()=>togglelike(index)} poster={movie.poster} title={movie.title} rating={movie.rating} />
      ))
    }
       </>
    )
}