import React, { useEffect, useState } from 'react'

const MovieSearch = () => {

    let Sno = 1;

    const[searchMovie, setSearchMovie] = useState("");
    const[movie, setMovie] = useState([]);
    const[selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        fetch(`https://www.omdbapi.com/?apikey=9608a144&s=${searchMovie}`)
        .then(res => res.json())
        .then(data => {
            if(data.Search) {
                setMovie(data.Search);
            }
            else {
                setMovie([]);
            }
        });
    }, [searchMovie]);

  return (
    <div className=''>
        <h2 className='text-center mt-5 font-semibold text-3xl mb-5'>Search Movie</h2>
        <input type="text" value={searchMovie} onChange={(e) => setSearchMovie(e.target.value)} placeholder='Search Movie' className='w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'/>
        <div className='p-5 border border-gray-300 rounded-lg flex gap-5 mt-5 bg-white'>
            <div className='p-5 border border-gray-300 rounded-lg w-96 h-[500px] overflow-y-scroll'>
                {
                    movie.length > 0 ? (
                        movie.map((items) => (
                            <p key={items.imdbID} onClick={() => setSelectedMovie(items)} className='text-lg cursor-pointer'>{Sno++}. <span className='hover:text-blue-500'>{items.Title}</span></p>
                        ))
                    ):(
                        <h2 className='text-center mt-20 font-semibold text-3xl text-gray-500'>No Movie Found</h2>
                    )
                } 
            </div>
            <div className='p-5 border border-gray-300 rounded-lg w-96 h-[500px]'>
                {selectedMovie ? (
                    <div className='flex flex-col items-center gap-3'>
                        <img src={selectedMovie.Poster} alt={selectedMovie.Title} className='object-cover object-center h-96 rounded-lg'/>
                        <h3 className='text-lg font-semibold'>{selectedMovie.Title}</h3>
                        <p className='text-gray-500'>Release Date: {selectedMovie.Year}</p>
                    </div>
                ) : (
                    <h2 className='text-center mt-20 font-semibold text-3xl text-gray-500'>No Movie Selected</h2>
                )}
            </div>
        </div>
    </div>
  )
}

export default MovieSearch