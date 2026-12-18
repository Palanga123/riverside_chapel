import { FaBars, FaUser } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import logo from "@/assets/logo_2.png";

const Header = () => {
    const [showContent, setShowContent] = useState(false);
    const { url } = usePage();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setShowContent(false);
        };
        if (showContent) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleKeyDown);
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [showContent]);

    const links = [
        { id: 1, name: "Home",       href: "/#hero" },
        { id: 2, name: "About Us",   href: "/about" },
        { id: 3, name: "Ministries", href: "/ministries" },
        { id: 4, name: "Sermons",    href: "/sermons" },
        { id: 5, name: "Articles",   href: "/articles" },
        { id: 6, name: "Events",     href: "/events" },
        { id: 7, name: "Reach Out to Us", href: "/contact" },
    ];

    const isLinkActive = (href: string) => {
        const path = href.split('#')[0];
        if (path === '/' || path === '') {
            return url === '/' || url === '/#hero';
        }
        return url.startsWith(path);
    };

    return (
        <header className="w-full sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="w-11/12 md:w-4/5 mx-auto flex items-center justify-between h-24">

                {/* Logo & Church Name */}
                <Link href="/#hero" className="flex items-center gap-3">
                    <img src={logo} alt="Riverside Chapel" className="h-12 w-auto object-contain" />
                    <div>
                        <span className="font-medium md:font-bold md:text-2xl text-gray-900 block">
                            Riverside Chapel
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
                                    className={`px-4 py-2 font-medium transition-colors rounded-md ${
                                        active
                                            ? "underline decoration-2 decoration-red-600/50 underline-offset-8"
                                            : "text-gray-800 hover:text-red-700 hover:bg-gray-50"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <a
                        href="/#membership"
                        className="hidden items-center gap-2 bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase px-4 py-2.5 rounded transition-colors"
                    >
                        <FaUser className="text-[11px]" />
                        Member Portal
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <div className="flex items-center gap-3 lg:hidden">
                    <a
                        href="/#membership"
                        className="hidden bg-[#24335c] text-white text-xs font-bold p-2.5 rounded"
                    >
                        <FaUser />
                    </a>
                    <button
                        className="p-2 text-gray-700 hover:text-red-700 transition-colors"
                        onClick={() => setShowContent(!showContent)}
                        aria-label="Toggle Navigation"
                        aria-expanded={showContent}
                    >
                        {showContent ? <FaX className="text-lg" /> : <FaBars className="text-lg" />}
                    </button>
                </div>
            </div>

            {/* Mobile Backdrop */}
            <div
                onClick={() => setShowContent(false)}
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
                    showContent ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
            />

            {/* Mobile Slide-In Drawer (Right to Left) */}
            <aside
                aria-hidden={!showContent}
                className={`fixed top-0 right-0 z-50 h-full w-72 max-w-[80vw] bg-white border-l border-gray-200 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
                    showContent ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="h-20 px-6 flex items-center justify-between border-b border-gray-100">
                    <span className="text-base text-gray-900">Menu</span>
                    <button
                        className="p-2 text-gray-700 hover:text-red-700 transition-colors"
                        onClick={() => setShowContent(false)}
                        aria-label="Close Navigation"
                    >
                        <FaX className="text-lg" />
                    </button>
                </div>

                <nav className="flex flex-col gap-2 px-6 py-6 overflow-y-auto flex-1">
                    {links.map((link) => (
                        <Link
                            key={link.id}
                            href={link.href}
                            onClick={() => setShowContent(false)}
                            className="block py-2.5 text-sm uppercase text-gray-700 hover:text-red-700 hover:bg-red-50/50 px-3 rounded transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="/#membership"
                        onClick={() => setShowContent(false)}
                        className="mt-4 text-center bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase py-3 rounded transition-colors"
                    >
                        Member Portal
                    </a>
                </nav>
            </aside>
        </header>
    );
};

export default Header;
