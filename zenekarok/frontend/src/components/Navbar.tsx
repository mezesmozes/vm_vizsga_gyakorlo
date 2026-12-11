import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar(): React.JSX.Element {
  return (
    <nav className="navbar navbar-expand navbar-custom justify-content-center">
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink to="/" end className="nav-link">
            Kezdőoldal
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/zenekarok" className="nav-link">
            A rock zene nagy csapatai
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/hozzaadasEgyuttes" className="nav-link">
            Együttes feltöltése
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}