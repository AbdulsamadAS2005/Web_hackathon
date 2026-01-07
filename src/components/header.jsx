import React from 'react'
import { Link } from 'react-router-dom'

// export default function Header() {
//   return (
//     <div className="header">
//         <div className="innerheader">
//             <h2>ENTREPEDIA</h2>
//             <div className="navbar">
//                 <Link>Home</Link>
//                 <Link>Product</Link>
//                 <Link>Services</Link>
//                 <Link>Resources</Link>
//                 <Link>About</Link>
//             </div>
//             <Link className='signinbtn'>Sign in</Link>
//         </div>
//     </div>
//   )
// }


export default function Header() {
  return (
    <header className="header-container">

      <nav className="main-nav">
        <div className="logo-section">
          <div className="logo-icon">E</div>
          <span>Entrepedia</span>
        </div>

        <div className="nav-links-pill">
          <a href="/">Home</a>
          <div className="dropdown-trigger">Products ▾</div>
          <div className="dropdown-trigger">Services ▾</div>
          <div className="dropdown-trigger">Resources ▾</div>
          <a href="/about">About</a>
        </div>

        <button className="sign-in-btn">Sign in</button>
      </nav>
    </header>
  );
}