import React, { useEffect, useState } from 'react';
import './Player.css';
import backarrow from '../../assets/Netflix/back_arrow_icon.png';
import { useParams, useNavigate } from 'react-router-dom';

export default function Player() {
  const { movieid } = useParams();
  const navigate = useNavigate();
  const [youtubeKey, setYoutubeKey] = useState(null);
  function Moveforward()
  {
    navigate('/')
  }
  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OTQ4YmI1NDE1NzJkZmQxMGE2ZjI0NjVlMDljMzk2NyIsIm5iZiI6MTc1NTg3MDI2Ni4xOTM5OTk4LCJzdWIiOiI2OGE4NzQzYTU4OGVkNzUyYzRlZDE5NzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.rXJYiaCoKNqoOSaUHbo-hXlixNs-HYPYBi-M1MnoLuM',
      },
    };

    fetch(`https://api.themoviedb.org/3/movie/${movieid}/videos?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => {
       
        
          setYoutubeKey(res.results[0]);
        
      })
      .catch((err) => console.error(err));
  }, [movieid]);

  return (
    <div className="Player flex flex-col items-center justify-center w-full max-w-[1200px] mx-auto p-4 mt-8">
      <img
        src={backarrow}
        alt="Back"
        className="cursor-pointer absolute left-4 top-4 w-[50px]"
        onClick={Moveforward}
      />

      <div className="w-full aspect-video relative top-12">
        {youtubeKey ? (
          <iframe
            className="w-full h-[500px] rounded-lg"
            src={`https://www.youtube.com/embed/${youtubeKey.key}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          
        ) : (
          <p className="text-white text-center mt-4">No video found for this movie.</p>
        )}
        {youtubeKey &&
         <div className="flex justify-between mb-20 text-white">
          <p>{youtubeKey.published_at}</p>
          <p>{youtubeKey.name}</p>
          <p>{youtubeKey.type}</p>
        </div>
}
      </div>
    </div>
  );
}
