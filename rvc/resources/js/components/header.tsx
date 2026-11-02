import { FaBars, FaUser } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import logo from "@/assets/logo.png";

const Header = () => {
    const [showContent, setShowContent] = useState(false);
    const { url } = usePage();

    const links = [
        { id: 1, name: "Home",       href: "/#hero" },
        { id: 2, name: "About Us",   href: "/about#hero" },
        { id: 3, name: "Ministries", href: "/ministries#hero" },
        { id: 4, name: "Sermons",    href: "/sermons#hero" },
        { id: 5, name: "Articles",   href: "/#articles" },
        { id: 6, name: "Contact",    href: "/#contact" },
    ];

    const isLinkActive = (href: string) => {
        const path = href.split('#')[0];
        if (path === '/' || path === '') {
            return url === '/' || url === '/#hero';
        }
        return url.startsWith(path);
    };

    return (
        <header className="w-full sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="w-11/12 md:w-4/5 mx-auto flex items-center justify-between h-20">

                {/* Logo & Church Name */}
                <Link href="/#hero" className="flex items-center gap-3">
                    <img src={logo} alt="Riverside Chapel" className="h-12 w-auto object-contain" />
                    <div>
                        <span className="font-extrabold text-xl tracking-tight text-gray-900 block leading-tight">
                            Riverside Chapel
                        </span>
                        <span className="text-[10px] tracking-widest text-red-700 uppercase font-bold block">
                            Preaching Christ Crucified
                        </span>
                    </div>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden lg:flex items-center gap-1">
                    <nav className="flex items-center gap-1 mr-4">
                        {links.map((link) => {
                            const active = isLinkActive(link.href);
                            return (
                                <Link
                                    key={link.id}
                                    href={link.href}
                                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors rounded-md ${
                                        active
                                            ? "text-red-700 font-bold bg-red-50/70"
                                            : "text-gray-600 hover:text-red-700 hover:bg-gray-50"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <a
                        href="/#membership"
                        className="inline-flex items-center gap-2 bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-colors shadow-sm"
                    >
                        <FaUser className="text-[11px]" />
                        Member Portal
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <div className="flex items-center gap-3 lg:hidden">
                    <a
                        href="/#membership"
                        className="bg-[#24335c] text-white text-xs font-bold p-2.5 rounded"
                    >
                        <FaUser />
                    </a>
                    <button
                        className="p-2 text-gray-700 hover:text-red-700 transition-colors"
                        onClick={() => setShowContent(!showContent)}
                        aria-label="Toggle Navigation"
                    >
                        {showContent ? <FaX className="text-lg" /> : <FaBars className="text-lg" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {showContent && (
                <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg">
                    <div className="flex flex-col gap-2">
                        {links.map((link) => (
                            <Link
                                key={link.id}
                                href={link.href}
                                onClick={() => setShowContent(false)}
                                className="block py-2.5 text-xs font-bold uppercase tracking-widest text-gray-700 hover:text-red-700 hover:bg-red-50/50 px-3 rounded transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="/#membership"
                            onClick={() => setShowContent(false)}
                            className="mt-2 text-center bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase tracking-wider py-3 rounded transition-colors"
                        >
                            Member Portal
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
