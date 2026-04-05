import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { logout, selectUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Logo from "./Logo";

const Navbar = () => {
  const navigate = useNavigate();
  const user = useSelector(selectUser);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  // const user = localStorage.getItem("authToken");

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const dispatch = useDispatch();

  const handleLogout = () => {
    // localStorage.removeItem("authToken");
    dispatch(logout());
    navigate("/home").then(() => {
      // window.location.reload(true);
      // alert("Successfully logged out");
    });
  };

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.matchMedia("(max-width: 1000px)").matches);
    };

    // Check screen size on mount
    checkScreenSize();

    // Add event listener for changes in screen size
    window.addEventListener("resize", checkScreenSize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  const navbarStyle = {
    display: 'flex',
    justifyContent: "space-between",
    alignItems: "center",
    background: "var(--nav-background)",
    color: "var(--white-text)",
    padding: "10px 20px",
    boxShadow: "var(--nav-shadow)",
    height: "60px",
    margin: "auto",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const linkContainerStyle = {
    display: !isSmallScreen ? "flex" : "none",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
  };

  const linkStyle = {
    color: "var(--white-text)",
    textDecoration: "none",
    fontSize: "21px",
    fontWeight: "500",
    padding: "6px 12px",
    borderRadius: "6px",
    transition: "all var(--transition-normal)",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "2px",
      background: "#E76F51",
      transform: "scaleX(0)",
      transformOrigin: "right",
      transition: "transform var(--transition-normal)",
    },
    "&:hover::before": {
      transform: "scaleX(1)",
      transformOrigin: "left",
    },
  };

  const iconStyle = {
    cursor: "pointer",
    display: isSmallScreen ? "block" : "none",
    fontSize: "24px",
    color: "var(--white-text)",
    padding: "6px",
    borderRadius: "6px",
    transition: "all var(--transition-normal)",
    "&:hover": {
      background: "rgba(231, 111, 81, 0.2)",
    },
  };

  const menuStyle = {
    display: isSmallScreen ? (menuOpen ? "flex" : "none") : "none",
    flexDirection: "column",
    alignItems: "center",
    position: "absolute",
    width: "90%",
    margin: "auto",
    top: "72px",
    left: "0",
    right: "0",
    background: "var(--nav-background)",
    boxShadow: "var(--nav-shadow)",
    zIndex: 1,
    transition: "all var(--transition-normal)",
    padding: "20px 0",
    borderRadius: "0 0 12px 12px",
    gap: "12px",
  };

  return (
    <div style={navbarStyle}>
      <Logo />
      <div>
        <div style={linkContainerStyle}>
          <Link to="/home" style={linkStyle}>
            Home
          </Link>
          {user && (
            <>
              <Link to="/my-items" style={linkStyle}>
                My Items
              </Link>
              <Link to="/all-items" style={linkStyle}>
                All Items
              </Link>
              <Link to="/all-items/lost" style={linkStyle}>
                Lost
              </Link>
              <Link to="/all-items/found" style={linkStyle}>
                Found
              </Link>
              <Link to="/raise-a-concern" style={linkStyle}>
                Raise a concern
              </Link>
              <Link to="/helpers" style={linkStyle}>
                Helpers
              </Link>
              <Link to="/claimants" style={linkStyle}>
                Claimers
              </Link>
              <Link to="/" style={linkStyle} onClick={handleLogout}>
                Logout
              </Link>
            </>
          )}
          {!user && (
            <>
              <Link to="/sign-up" style={linkStyle}>
                Sign Up
              </Link>
              <Link to="/sign-in" style={linkStyle}>
                Sign In
              </Link>
            </>
          )}
        </div>
        <span style={iconStyle} onClick={handleToggleMenu}>
          {menuOpen ? "✕" : "☰"}
        </span>
      </div>
      <div style={menuStyle}>
        <Link to="/home" style={linkStyle}>
          Home
        </Link>
        {user && (
          <>
            <Link to="/my-items" style={linkStyle}>
              My Items
            </Link>
            <Link to="/all-items" style={linkStyle}>
              All Items
            </Link>
            <Link to="/all-items/lost" style={linkStyle}>
              Lost
            </Link>
            <Link to="/all-items/found" style={linkStyle}>
              Found
            </Link>
            <Link to="/raise-a-concern" style={linkStyle}>
              Raise a concern
            </Link>
            <Link to="/helpers" style={linkStyle}>
              Helpers
            </Link>
            <Link to="/claimants" style={linkStyle}>
              Claimers
            </Link>
            <Link to="/" style={linkStyle} onClick={handleLogout}>
              Logout
            </Link>
          </>
        )}
        {!user && (
          <>
            <Link to="/sign-up" style={linkStyle}>
              Sign Up
            </Link>
            <Link to="/sign-in" style={linkStyle}>
              Sign In
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
