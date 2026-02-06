import { useState } from 'react';
import './Dropdown.scss';
import iconArrowDown from '../assets/icon-arrow-down.svg';
import iconArrowUp from '../assets/icon-arrow-up.svg';

interface DropdownItem {
  label: string;
  icon?: string;
}

interface DropdownProps {
  label: string;
  items: DropdownItem[];
  isMobile?: boolean;
}

export const Dropdown = ({ label, items, isMobile }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className={`dropdown ${isMobile ? 'mobile' : ''}`}
      onMouseEnter={() => !isMobile && setIsOpen(true)}
      onMouseLeave={() => !isMobile && setIsOpen(false)}>
      <button className="dropdown-toggle" onClick={toggleDropdown} aria-expanded={isOpen}>
        {label}
        <img src={isOpen ? iconArrowUp : iconArrowDown} alt="" className="arrow-icon" />
      </button>

      {isOpen && (
        <ul className="dropdown-menu">
          {items.map((item, index) => (
            <li key={index} className="dropdown-item">
              <a href="#">
                {item.icon && <img src={item.icon} alt="" className="item-icon" />}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
