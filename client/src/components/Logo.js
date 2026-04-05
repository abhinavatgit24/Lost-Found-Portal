import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: 'var(--white-text)',
    fontSize: '18px',
    fontWeight: 'bold',
    marginRight: '20px',
    padding: '8px 12px',
    borderRadius: '8px',
    background: 'var(--primary-gradient)',
    boxShadow: 'var(--card-shadow)',
    transition: 'all var(--transition-normal)',
    position: 'relative',
    overflow: 'hidden',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
      transform: 'translateX(-100%)',
      transition: 'transform var(--transition-normal)',
    },
    '&:hover::after': {
      transform: 'translateX(100%)',
    },
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: 'var(--hover-shadow)',
    }
  };

  const iconStyle = {
    marginRight: '8px',
    fontSize: '20px',
    background: 'var(--white-text)',
    color: '#E76F51',
    padding: '4px 6px',
    borderRadius: '6px',
    boxShadow: 'var(--card-shadow)',
    transform: 'rotate(-10deg)',
    transition: 'all var(--transition-normal)',
    '&:hover': {
      transform: 'rotate(0deg)',
    }
  };

  const textContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  };

  const mainTextStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: 'var(--white-text)',
    textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const subTextStyle = {
    fontSize: '10px',
    opacity: '0.9',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: 'var(--white-text)',
    background: 'rgba(231, 111, 81, 0.2)',
    padding: '2px 6px',
    borderRadius: '4px',
  };

  return (
    <Link to="/home" style={logoStyle}>
      <span style={iconStyle}>🔍</span>
      <div style={textContainerStyle}>
        <span style={mainTextStyle}>Lost & Found</span>
        <span style={subTextStyle}>MINI PROJECT</span>
      </div>
    </Link>
  );
};

export default Logo; 