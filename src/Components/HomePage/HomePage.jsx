import React from 'react'
import './homepage.css'

function HomePage({sideNavbar}) {


    const options = [
    "All",
    "twenty20 cricket",
    "Music",
    "Ajay Devgn",
    "Film criticisms",
    "Thrillers",
    "Dramedy",
    "Mixes",
    "Web Development",
    "Marvel Studios",
    "Softwrae Framework",
    "Hritik Roshan",
    "Movies",
    "hfhhffjgu",
    "jvhchjj",
    "jvjvbb",
    "hjvhuggi",
    "hugihihoj",
  ];

  return (
     <div className={sideNavbar ? "homePage" : "fullHomePage"}>
      <div className="homePage_options">
        {options.map((item, index) => {
          return (
            <div key={index} className="homePage_option">
              {item}
            </div>
          );
        })}
      </div>

      <div
        className={sideNavbar ? "home_mainPage" : "home_mainPageWithoutlink"}
      >
        
          

         

          
        
            <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>

             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>

             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>

             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>

             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>

             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>


             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>


             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>


             <div className="youtube_Video" >
              <div className="youtube_thumbnailBox">
                <img src="avenger.webp" alt="" className="youtube_thumbnailPic" />
                <div className="youtube_timingthumbnail">28:05</div>
              </div>

              {/* <div className="youtube_videoTitle"></div> */}

              <div className="youtube_TitleBox">
                <div className="youtubeTitleBoxProfile" >
                  <img
                    src=" https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
                    alt=""
                    className="youtube_thumbnail_Profile"
                  />
                </div>
                <div className="youtubeTitleBox_Title">
                  <div className="youtube_videoTitle">Avengers:Endgame | Official Trailer | Hindi | In Cinemas April 26</div>
                  <div className="youtube_channelName">indiaMarvel</div>
                  <div className="youtubeVideo_likes">22</div>

                </div>
              </div>
            </div>
         
      
      </div>
    </div>
  )
}

export default HomePage