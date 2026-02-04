
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Nav = () => {
  const location = useLocation(); // Hook to get current path

  return (
    <nav className="nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
      <Link to="/add" className={location.pathname === '/add' ? 'active' : ''}>Add Quote</Link>
    </nav>
  );
};

export default Nav;