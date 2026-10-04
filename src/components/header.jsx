import { FaBars, FaFacebook, FaLinkedin, FaEnvelope, FaMobileAlt } from "react-icons/fa";
import { FaLocationDot, FaX } from "react-icons/fa6";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Header = () => {

    const [showContent, setShowContent] = useState(false);

    const socials = [
        { id: 1, icon: <FaFacebook />, href: "https://facebook.com/profile.php?id=100089700964105&mibextid=ZbWKwl" },
        { id: 2, icon: <FaLinkedin />, href: "#" },
        { id: 3, icon: <FaEnvelope />, href: "mailto:riversidechapel@gmail.com" },
    ];

    const links = [
        { id: 1, name: "Home",       href: "/#hero" },
        { id: 2, name: "Ministries", href: "/ministries#hero" },
        { id: 3, name: "Sermons",    href: "/sermons#hero" },
        { id: 4, name: "About",      href: "/about#hero" },
    ];

    return (
        <header className="w-full sticky top-0 z-50 shadow-sm">

            {/* Top info bar */}
            <div className="w-full bg-gray-700 text-gray-200 text-xs">
                <div className="w-11/12 md:w-4/5 mx-auto py-2 flex flex-col md:flex-row items-center justify-between gap-1">
                    <div className="flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1.5">
                            <FaMobileAlt className="text-red-400" />
                            +260 974323234
                        </span>
                        <span className="flex items-center gap-1.5">
                            <FaLocationDot className="text-red-400" />
                            Kaminda Drive, Riverside, Kitwe
                        </span>
                    </div>
                    <div className="hidden md:flex items-center gap-1">
                        <span className="text-gray-400 tracking-wider mr-1">Socials</span>
                        <span className="text-gray-500">|</span>
                        {socials.map(s => (
                            <a key={s.id} href={s.href} target="_blank" rel="noreferrer"
                               className="px-2 py-1 hover:text-white transition-colors text-base">
                                {s.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main nav — white with logo */}
            <div className="w-full bg-white border-b border-gray-200">
                <div className="w-11/12 md:w-4/5 mx-auto flex items-center justify-between h-16">

                    {/* Logo */}
                    <NavLink to="/#hero" className="flex items-center gap-2">
                        <img src={logo} alt="Riverside Chapel Logo" className="h-16 w-auto object-contain" />
                    </NavLink>

                    {/* Desktop links */}
                    <nav className="hidden md:flex items-center">
                        {links.map(link => (
                            <NavLink
                                key={link.id}
                                to={link.href}
                                className={({ isActive }) =>
                                    `px-5 py-5 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 ${
                                        isActive
                                            ? 'text-red-700 border-red-700'
                                            : 'text-gray-600 hover:text-red-700 border-transparent'
                                    }`
                                }>
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        className="block md:hidden p-2 text-gray-700 hover:text-red-700 transition-colors"
                        onClick={() => setShowContent(!showContent)}>
                        {showContent ? <FaX className="text-base" /> : <FaBars className="text-base" />}
                    </button>
                </div>

                {/* Mobile dropdown */}
                {showContent && (
                    <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2">
                        {links.map(link => (
                            <NavLink
                                key={link.id}
                                to={link.href}
                                onClick={() => setShowContent(false)}
                                className="block py-3 text-xs font-bold uppercase tracking-widest text-gray-700 hover:text-red-700 border-b border-gray-100 transition-colors">
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;