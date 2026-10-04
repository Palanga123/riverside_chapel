import { FaFacebook, FaInstagram, FaPhone, FaEnvelope, FaYoutube } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {

    const quickLinks = [
        { name: 'Home',       href: '/#hero' },
        { name: 'Ministries', href: '/ministries#hero' },
        { name: 'Sermons',    href: '/sermons#hero' },
        { name: 'About Us',   href: '/about#hero' },
    ];

    const ministryLinks = [
        "Men's Ministry",
        "Women's Ministry",
        "Children's Ministry",
        "Young People's Ministry",
        "Music Ministry",
        "Outreach Ministry",
    ];

    return (
        <footer className="w-full bg-gray-900 text-gray-400 text-sm">

            {/* Main grid */}
            <div className="w-11/12 md:w-4/5 mx-auto py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Column 1 — Brand + about */}
                <div className="md:col-span-1">
                    <img src={logo} alt="Riverside Chapel" className="h-20 w-auto object-contain mb-4 brightness-0 invert" />
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                        Our mission is to preach Christ and Him crucified, making disciples
                        and building a community rooted in the Word of God.
                    </p>
                    {/* Social icons */}
                    <div className="flex items-center gap-3 mt-2">
                        <a href="https://facebook.com/profile.php?id=100089700964105&mibextid=ZbWKwl"
                           target="_blank" rel="noreferrer"
                           className="w-8 h-8 rounded-full bg-gray-700 hover:bg-red-700 flex items-center justify-center transition-colors">
                            <FaFacebook className="text-white text-sm" />
                        </a>
                        <a href="#"
                           className="w-8 h-8 rounded-full bg-gray-700 hover:bg-red-700 flex items-center justify-center transition-colors">
                            <FaInstagram className="text-white text-sm" />
                        </a>
                        <a href="#"
                           className="w-8 h-8 rounded-full bg-gray-700 hover:bg-red-700 flex items-center justify-center transition-colors">
                            <FaYoutube className="text-white text-sm" />
                        </a>
                    </div>
                </div>

                {/* Column 2 — Quick Links */}
                <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5">
                        Quick Links
                    </h4>
                    <ul className="flex flex-col gap-3">
                        {quickLinks.map(link => (
                            <li key={link.name}>
                                <NavLink to={link.href}
                                    className="text-gray-400 hover:text-red-400 transition-colors text-xs flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-red-600 inline-block"></span>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 — Ministries */}
                <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5">
                        Ministries
                    </h4>
                    <ul className="flex flex-col gap-3">
                        {ministryLinks.map(m => (
                            <li key={m}>
                                <NavLink to="/ministries#hero"
                                    className="text-gray-400 hover:text-red-400 transition-colors text-xs flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-red-600 inline-block"></span>
                                    {m}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4 — Contact */}
                <div id="contact">
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5">
                        Contact Us
                    </h4>
                    <ul className="flex flex-col gap-4">
                        <li>
                            <a href="tel:+260763959660"
                               className="flex items-start gap-3 hover:text-red-400 transition-colors group">
                                <FaPhone className="text-red-600 mt-0.5 shrink-0 group-hover:text-red-400" />
                                <span className="text-xs">+260 763 959 660</span>
                            </a>
                        </li>
                        <li>
                            <a href="tel:+260974323234"
                               className="flex items-start gap-3 hover:text-red-400 transition-colors group">
                                <FaPhone className="text-red-600 mt-0.5 shrink-0 group-hover:text-red-400" />
                                <span className="text-xs">+260 974 323 234</span>
                            </a>
                        </li>
                        <li>
                            <a href="mailto:riversidechapel@gmail.com"
                               className="flex items-start gap-3 hover:text-red-400 transition-colors group">
                                <FaEnvelope className="text-red-600 mt-0.5 shrink-0 group-hover:text-red-400" />
                                <span className="text-xs">riversidechapel@gmail.com</span>
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <FaLocationDot className="text-red-600 mt-0.5 shrink-0" />
                            <span className="text-xs">Kaminda Drive, Riverside, Kitwe, Zambia</span>
                        </li>
                    </ul>

                    {/* Service times mini block */}
                    <div className="mt-6 pt-5 border-t border-gray-800">
                        <p className="text-white text-xs font-bold uppercase tracking-wider mb-3">Service Times</p>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Sunday Bible Class — 9:00 AM<br />
                            Sunday Service — 10:00 AM<br />
                            Holy Communion — 1:00 PM (Biweekly)
                        </p>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-800">
                <div className="w-11/12 md:w-4/5 mx-auto py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
                    <p>Copyright &copy; {new Date().getFullYear()} Riverside Chapel. All rights reserved.</p>
                    <p>Kitwe, Zambia</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;