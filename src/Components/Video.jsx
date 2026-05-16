import { useEffect } from "react";
import { useState } from 'react';
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
function Video() {
	const [videos,setVideosData] = useState({});
		async function playVideo() {
			const apivdos = await fetch(
				'https://api.pexels.com/v1/videos/search?query=pizza',
				{
					headers: {
						'Authorization': "MVty7EbQf3SlmLUvLGzWXZXrlxmOTIe0P6XMZmCw4MaearmCTrcCT6zw",
					}
				}
			);
			const videoData = await apivdos.json();
			setVideosData(videoData);
		}
		useEffect(() => {
            playVideo();
        }, []); 
   
	
	return (
		<>
        <section className="video-section">	
		<div className="wrapper">
			<h3>What is Chase?</h3>
			<p className="subtitle">Watch our promotional video</p>
			<div className="container">
			<div className="row">
				{videos.videos && videos.videos.map((video,i) => (
					<VideoCard key={video.id} obj={video} indx={i}/>
				))}
			
			</div>
			<a href="#" className="button-1">Begin</a>
		</div>
		</div>
	</section>
	</>
    );
}

function VideoCard({ obj, indx }) {
	const style = {
		width: '100%',
		height: '300px',
		objectFit: 'cover',
		objectPosition: 'center'	
	}
	const styleforplybtn = {
		position: 'relative',
		top: '50%',
		/* color: red; */
		backgroundColor: 'transparent',
		/* opacity: .5; */
		zIndex: '9999',
		borderRadius: '50%',
		border: '1px solid #fff',
		padding: '10px'
	}
	return (
		<>
			<div className="col-md-4">
				<a onClick={() => handleClick(obj.video_files[0].link)}  className="video-card">
					<span className="playbutton" style={styleforplybtn}>▶</span>
					<img src={obj.image} alt={obj.user.name} className="video-thumbnail d-block w-100" style={style}/>
					{indx%3 === 0?<><div className="row"><hr/></div></>:''}
				</a>
			</div>
		</>
	);
}

function handleClick(videolink) {
	console.log(videolink);
	Fancybox.show([{ src: videolink }]);
}
export default Video;
                     