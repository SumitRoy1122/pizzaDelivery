import { useEffect } from 'react';
import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
 function Reviews() {
    const [allrevws,getallrevws] = useState({});
    async function getReviews() {
        const resp = await fetch('https://dummyjson.com/quotes');
        const reviewsData = await resp.json();
        getallrevws(reviewsData);
        // Do something with the reviews data
    }
    useEffect(() => {
        getReviews();
    }, []);
   

    return (
        <>  
        <Carousel data-bs-theme="dark">
       {allrevws.quotes && allrevws.quotes.map((quotes,no) => ( 
         <Carousel.Item className={`${no === 0 ? '' : ''}`} key={quotes.id}>
        <div className='row justify-content-center reviews'>
          <div className='col-8 text-center'> 
          <h5>{quotes.author}</h5>
            <p>{quotes.quote}</p>
          </div>
          </div>
      </Carousel.Item>
        ))} 
    </Carousel>
        </>
        ); 
    };
    export default Reviews;
