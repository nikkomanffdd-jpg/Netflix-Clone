import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/Profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";

/*
  Navbar component
  - Purpose: top navigation bar for the app. Shows brand logo, nav links,
    quick actions (search & notifications), and the user profile area.
  - Where to customize:
    * Change the links in the <ul> for navigation labels.
    * Replace the static dropdown with interactive logic to open/close it.
    * To render nested content inside the navbar, see the "children" note below.
  - Accessibility notes:
    * Keep `alt` text descriptive for images (logo, icons, profile) to help screen readers.
    * Consider keyboard interaction and focus styles for the dropdown and links.
  - Performance tips:
    * Use optimized images (svgs for icons, compressed png/jpg for photos).
    * Lazy-load large media assets where appropriate.
*/

const Navbar = () => {
  return (
    <div className="navbar">
      {/* LEFT: brand and primary navigation links */}
      <div className="navbar-left">
        {/* Logo: keep a concise alt text for accessibility */}
        <img src={logo} alt="Netflix logo" className="icons" />
        {/* Navigation links (static list). Replace or map these from props/state if dynamic links are needed. */}
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New $ Popular</li>
          <li>My List</li>
          <li>Browse By Language</li>
        </ul>
      </div>

      {/* RIGHT: search, notifications, and profile menu */}
      <div className="navbar-right">
        {/* Search icon: alt text helps screen readers */}
        <img src={search_icon} alt="Search" className="icons" />

        {/*
          Placeholder text: currently renders the literal word "children".
          If you want the Navbar to render nested React children, change the
          component signature to accept `children` and render `{children}` here:

            const Navbar = ({ children }) => { ... }
            then replace <p>children</p> with <div className="nav-children">{children}</div>

          This is useful when you want to insert small elements (badges, links)
          into the navbar from a parent component.
        */}
        <p>children</p>

        {/* Notifications */}
        <img src={bell_icon} alt="Notifications" className="icons" />

        {/* Profile area: image, caret and dropdown menu (static for now) */}
        <div className="navbar-profile">
          {/* Profile image: use a descriptive alt like user's name when available */}
          <img src={profile_img} alt="Profile" className="profile" />
          {/* Caret icon: typically toggles the dropdown menu */}
          <img src={caret_icon} alt="Profile menu" />

          {/* Dropdown: static content today. Convert to conditional rendering when adding interactivity. */}
          <div className="dropdown">
            <p>Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
