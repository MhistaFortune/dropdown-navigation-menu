import { useState } from 'react';
import './Navbar.scss';
import { Dropdown } from './Dropdown';
import logo from '../assets/logo.svg';
import iconMenu from '../assets/icon-menu.svg';
import iconCloseMenu from '../assets/icon-close-menu.svg';
import iconTodo from '../assets/icon-todo.svg';
import iconCalendar from '../assets/icon-calendar.svg';
import iconReminders from '../assets/icon-reminders.svg';
import iconPlanning from '../assets/icon-planning.svg';

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const featuresItems = [
        { label: 'Todo List', icon: iconTodo },
        { label: 'Calendar', icon: iconCalendar },
        { label: 'Reminders', icon: iconReminders },
        { label: 'Planning', icon: iconPlanning },
    ];

    const companyItems = [
        { label: 'History' },
        { label: 'Our Team' },
        { label: 'Blog' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img src={logo} alt="snap" className="logo" />
                <ul className="nav-links desktop-only">
                    <li>
                        <Dropdown label="Features" items={featuresItems} />
                    </li>
                    <li>
                        <Dropdown label="Company" items={companyItems} />
                    </li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">About</a></li>
                </ul>
            </div>

            <div className="navbar-right desktop-only">
                <a href="#" className="login-btn">Login</a>
                <a href="#" className="register-btn">Register</a>
            </div>

            <button className="mobile-menu-toggle mobile-only" onClick={() => setIsMobileMenuOpen(true)}>
                <img src={iconMenu} alt="menu" />
            </button>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
                        <button className="close-menu-btn" onClick={() => setIsMobileMenuOpen(false)}>
                            <img src={iconCloseMenu} alt="close" />
                        </button>
                        <ul className="mobile-nav-links">
                            <li>
                                <Dropdown label="Features" items={featuresItems} isMobile />
                            </li>
                            <li>
                                <Dropdown label="Company" items={companyItems} isMobile />
                            </li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">About</a></li>
                        </ul>
                        <div className="mobile-auth-btns">
                            <a href="#" className="login-btn">Login</a>
                            <a href="#" className="register-btn">Register</a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
