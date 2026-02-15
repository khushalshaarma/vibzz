import "./navbar.scss";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { DarkModeContext } from "../../context/darkModeContext";
import { AuthContext } from "../../context/authContext";

const Navbar = () => {
  const { toggle, darkMode } = useContext(DarkModeContext);
  const { currentUser, logout } = useContext(AuthContext);
  const [openDropdown, setOpenDropdown] = useState(false);
  const navigate = useNavigate();

  const handleProfile = () => {
    if (currentUser) {
      navigate(`/profile/${currentUser.id}`); // go to logged in user's profile
    } else {
      navigate("/login");
    }
    setOpenDropdown(false);
  };

  const handleSettings = () => {
    navigate("/settings");
    setOpenDropdown(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login"); // or /register if you prefer
    setOpenDropdown(false);
  };

  return (
    <div className="navbar">
      <div className="left">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span>KhushVibe</span>
        </Link>
        <HomeOutlinedIcon />
        {darkMode ? (
          <WbSunnyOutlinedIcon onClick={toggle} />
        ) : (
          <DarkModeOutlinedIcon onClick={toggle} />
        )}
        <GridViewOutlinedIcon />
        <div className="search">
          <SearchOutlinedIcon />
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="right">
        <PersonOutlinedIcon onClick={() => setOpenDropdown(!openDropdown)} />
        <EmailOutlinedIcon />
        <NotificationsOutlinedIcon />

        <div className="user" onClick={() => setOpenDropdown(!openDropdown)}>
          <img src={currentUser.profilePic} alt="" />
          <span>{currentUser.name}</span>

          {openDropdown && (
            <div className="dropdown">
              <span onClick={handleProfile}>My Profile</span>
              <span onClick={handleSettings}>Settings</span>
              <span onClick={handleLogout}>Logout</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
