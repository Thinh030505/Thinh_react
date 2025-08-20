import myImage from "../images/Vector (9).png";
import myImage2 from "../images/Vector (10).png";
import myImage3 from "../images/Social.png";
import myImage4 from "../images/Logo.png";
import myImage5 from "../images/bg.jpg";

import "../CSS/home.css";

const Home = () => {
    return (
        <div>
            <div className="container">
                <div className="content_icon">
                    <div>
                        <img src={myImage} alt="" />+250 784 688 641
                        <img src={myImage2} alt="" />bbonteemma@gmail.com
                    </div>
                    <div>
                        <img src={myImage3} alt="" />
                        <img src={myImage3} alt="" />
                        <img src={myImage3} alt="" />
                        <img src={myImage3} alt="" />

                    </div>
                </div>
            </div>
            <div className="container_menu">
                <div className="section-1 ">
                    <div className="Logo">
                        <img src={myImage4} alt="" />
                    </div>
                    <div className="Menu">
                        <a href="/">Home</a>
                        <a href="/about">About</a>
                        <a href="/tour">Tour package</a>
                        <a href="/gallery">Gallery</a>
                        <a href="/blog">Blog</a>
                        <a href="/contact">Contact us</a>
                    </div>
                    <div className="Button">sign In</div>
                </div>
            </div>
            <div className="bg-container" style={{ backgroundImage: `url(${myImage5})` }}>
                <div className="bg-overlay">
                    {/* Text */}
                    <div className="section-content">
                        <h1>
                            Experience the beauty <br /> of Rwanda with us
                        </h1>
                        <p>Discover the Land of a Thousand Hills</p>
                    </div>
                    <div className="section-arrows">
                        <button className="arrow left">❮</button>
                        <button className="arrow right">❯</button>
                    </div>
                    <div className="search-box">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search activities or Destinations"
                        />
                        <div className="search-options">
                            <span>Guests <b>2 Adult</b></span>
                            <span>Date <b>12 - 13 April 2021</b></span>
                            <span>Package <b>All</b></span>
                        </div>
                        <button className="button">Book Now</button>
                    </div>
                </div>
            </div>

        </div>



    );
}
export default Home;