import React, { useState } from 'react'

import MenuIcon from "@mui/icons-material/Menu";


import SearchIcon from "@mui/icons-material/Search";
import KeyboardVoiceIcon from "@mui/icons-material/KeyboardVoice";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import NotificationImportantIcon from "@mui/icons-material/NotificationImportant";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import YouTubeIcon from '@mui/icons-material/YouTube';
import './Navbar.css';



const Navbar = ({setSideNavbarfunc, sideNavbar }) => {
    const [userPic, setUserPic] = useState(
    " https://th.bing.com/th/id/OIP.afscx61wTsHlXo6T9vo1SwHaHa?rs=1&pid=ImgDetMain"
  );
      const [mobileSearchMode, setMobileSearchMode] = useState(false);
      const [navbarModel, setNavbarModel] = useState(false);
      const [isLogedIn, setIsLogedIn] = useState(false);

      const sideNavbarfunc = () => {
    setSideNavbarfunc(!sideNavbar);
  };

   const handelClickModel = () => {
    setNavbarModel((prev) => !prev);
  };
  return (
    <div className="navbar">
      {!mobileSearchMode && (
        <div className="navbar-left">
          <div className="navbarHamberger" onClick={sideNavbarfunc}>
            <MenuIcon sx={{ color: "white" }} />
          </div>
          <div className="navbar_youtubeImg">
            <YouTubeIcon
              sx={{ fontSize: "34px" }}
              className="navbar_youtubeImage"
            />
            <div className="navbar_utubeTitle">YouTube</div>
          </div>
        </div>
      )}
      <div className="navbar-middle">
        {mobileSearchMode && (
          <div className="searchBoxformobile">
            <input
              type="search"
              className="SearchBox_input"
              placeholder="Search"
             
            />
            <div
              className="cancel-search"
              onClick={() => setMobileSearchMode(false)}
            >
              <ArrowBackIcon />
            </div>
          </div>
        )}

        <div className="navbar_searchBox">
          <input
            type="search"
            className="navbar_searchBoxInput"
            placeholder="Search"
            
          />

          <div className="navbar_searchIconBox" >
            <SearchIcon sx={{ color: "white", fontSize: "28px" }} />
          </div>
        </div>
        {!mobileSearchMode && (
          <div
            className="navbar_searchIconBoxforMobile"
            onClick={() => setMobileSearchMode(true)}
          >
            <SearchIcon
              sx={{
                color: "white",
                fontSize: "25px",
                width: "25px",
                height: "25px",
              }}
            />
          </div>
        )}
        <div className="navbar_mic">
          <KeyboardVoiceIcon sx={{ color: "white" }} />
        </div>
      </div>

      {!mobileSearchMode && (
        <div className="navbar-right">
          <div>
            <VideoCallIcon
              sx={{ color: "white", fontSize: "30px", cursor: "pointer" }}
            />
          </div>

          <NotificationImportantIcon
            className="notificationIcon"
            sx={{
              color: "white",
              fontSize: "30px",
              cursor: "pointer",
              display: { xs: "none", sm: "block", md: "block" },
            }}
          />
          <img
            onClick={handelClickModel}
            className="navbar-right-logo"
            src={userPic}
            alt="profile"
          />

          {navbarModel && (
            <div className="navbar-model">
              
                <div className="navbar-model-option" >
                  profile
                </div>
              
              
                <div
                  className="navbar-model-option"
                  
                >
                  Logout
                </div>
              
              
                <div
                  className="navbar-model-option"
                  
                >
                  Login
                </div>
              
            </div>
          )}
        </div>
      )}
      {/* {login && <Login setLoginModel={setLoginModel} />} */}
    </div>
  )
}

export default Navbar