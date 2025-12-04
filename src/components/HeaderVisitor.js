"use client";

import { useState } from "react";
import Link from "next/link";
import "../styles/header.css";

export default function Header({ logo = null, links = [], user = null, onLogout = null }) {
  const [open, setOpen] = useState(false);
  links=[
    
    { label: "Nosotros", href: "/Nosotros" },
    { label: "Programas ^", href: "/register" },
    { label: "Calendario", href: "/Calendario" },
    { label: "Películas", href: "/Películas" },
    { label: "Blog", href: "/Blog" },
    { label: "Aliados", href: "/Aliados" },
  ]
 

  return (

    <header className="header">
      
      <div className="header-container">
        
        {/* LOGO */}
        <Link href="/" className="header-logo">
          {logo ? logo : <span>AMBULANTE</span>}
        </Link>

        {/* BOTÓN MOBILE */}
        <button className="mobile-btn" onClick={() => setOpen(true)}>
          ☰
        </button>

        {/* LINKS DESKTOP */}
        <nav className="nav-desktop">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}

          {user && (
            <div className="user-area">
              {onLogout && (
                <button className="logout-btn" onClick={onLogout}>
                  Salir
                </button>
              )}

              <img className="avatar" src={user.avatar} alt={user.name} />
            </div>
          )}
        </nav>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div className="mobile-menu">
          <div className="mobile-header">
            <span>Menú</span>
            <button className="close-btn" onClick={() => setOpen(false)}>×</button>
          </div>

          <nav className="mobile-links">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {user && (
            <div className="mobile-user">
              <img className="avatar-lg" src={user.avatar} alt={user.name} />
              <p>{user.name}</p>

              {onLogout && (
                <button
                  className="logout-btn-lg"
                  onClick={() => {
                    setOpen(false);
                    onLogout();
                  }}
                >
                  Cerrar sesión
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
