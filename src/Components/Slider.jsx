import { useEffect } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react';
export default function Slider() {
    const [sliderData, setSliderData] = useState({});
      async function getSlider() {
                const resp = await fetch(
                    'https://api.pexels.com/v1/search?query=pizza',
                    {
                        headers: {
                            'Authorization': `MVty7EbQf3SlmLUvLGzWXZXrlxmOTIe0P6XMZmCw4MaearmCTrcCT6zw`,
                        }
                    }
                );
                const convertedtojson = await resp.json();
                console.log(convertedtojson.photos);
                setSliderData(convertedtojson);  
            }
        useEffect(() => {
            getSlider();
        }, []); 
    return (
    <Carousel data-bs-theme="dark">
       {sliderData.photos && sliderData.photos.map((photo,no) => ( 
         <Carousel.Item className={`${no === 0 ? '' : ''}`} key={photo.id}>
        <img
          className="d-block w-100"
          src={photo.src.landscape}
          alt={photo.alt}
        />
        <Carousel.Caption>
          <h5>{photo.photographer}</h5>
          <p>{photo.alt}</p>
        </Carousel.Caption>
      </Carousel.Item>
        ))} 
    </Carousel>
    );
}




   