import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import {
    FaFacebook,
    FaInstagram,
    FaPhone,
    FaEnvelope,
    FaYoutube,
    FaTwitter,
    FaGlobe,
} from 'react-icons/fa';
import { FaLocationDot, FaClock } from 'react-icons/fa6';

const socialIcon = (platform: string | null): ReactNode => {
    switch (platform?.toLowerCase()) {
        case 'facebook':
            return <FaFacebook className="text-base" />;
        case 'instagram':
            return <FaInstagram className="text-base" />;
        case 'twitter':
        case 'x':
            return <FaTwitter className="text-base" />;
        case 'youtube':
            return <FaYoutube className="text-base" />;
        default:
            return <FaGlobe className="text-base" />;
    }
};

const Footer = () => {
    const { contactDetails } = usePage().props;

    const phones = (contactDetails?.phones ?? []).filter((item) => item.show_on_landing);
    const emails = (contactDetails?.emails ?? []).filter((item) => item.show_on_landing);
    const addresses = (contactDetails?.addresses ?? []).filter((item) => item.show_on_landing);
    const socials = (contactDetails?.socials ?? []).filter((item) => item.show_on_landing);

    return (
        <footer className="w-full bg-[#24335c] text-gray-300 text-sm" id="contact">
            {/* Main content grid */}
            <div className="w-11/12 md:w-4/5 mx-auto py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Column 1: Contact Us */}
                <div>
                    <h4 className="text-white uppercase text-xs mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        Contact Us
                    </h4>
                    <ul className="flex flex-col gap-3.5 text-xs">
                        {phones.map((phone) => (
                            <li key={phone.id}>
                                <a
                                    href={phone.url || `tel:${phone.value.replace(/\s+/g, '')}`}
                                    className="flex items-center gap-3 hover:text-white transition-colors"
                                >
                                    <FaPhone className="text-red-400 shrink-0 text-sm" />
                                    <span>{phone.value}</span>
                                </a>
                            </li>
                        ))}
                        {emails.map((email) => (
                            <li key={email.id}>
                                <a
                                    href={email.url || `mailto:${email.value}`}
                                    className="flex items-center gap-3 hover:text-white transition-colors"
                                >
                                    <FaEnvelope className="text-red-400 shrink-0 text-sm" />
                                    <span>{email.value}</span>
                                </a>
                            </li>
                        ))}
                        {addresses.map((address) => (
                            <li key={address.id} className="flex items-start gap-3">
                                <FaLocationDot className="text-red-400 shrink-0 mt-0.5 text-sm" />
                                <span>{address.value}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 2: Service Times */}
                <div>
                    <h4 className="text-white uppercase text-xs mb-6 flex items-center gap-2">
                        <FaClock className="text-red-400 text-xs" />
                        Service Times
                    </h4>
                    <ul className="flex flex-col gap-2.5 text-xs text-gray-300">
                        <li className="flex justify-between border-b border-blue-900/50 pb-2">
                            <span className="text-white">Adult Bible Class</span>
                            <span className="text-red-300 font-medium">9:00 AM</span>
                        </li>
                        <li className="flex justify-between border-b border-blue-900/50 pb-2">
                            <span className="text-white">Main Worship Service</span>
                            <span className="text-red-300 font-medium">10:00 AM</span>
                        </li>
                        <li className="flex justify-between border-b border-blue-900/50 pb-2">
                            <span className="text-white">Holy Communion</span>
                            <span className="text-red-300 font-medium">1:00 PM (Biweekly)</span>
                        </li>
                        <li className="flex justify-between pb-1">
                            <span className="text-white">Midweek Bible Study</span>
                            <span className="text-red-300 font-medium">Wed - 6:00 PM</span>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Connect With Us */}
                <div>
                    <h4 className="text-white uppercase text-xs mb-4">
                        Connect With Us
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed mb-6">
                        Stay connected with our church family throughout the week for daily
                        encouragement, announcements, and sermon clips.
                    </p>
                    <div className="flex items-center gap-3">
                        {socials.map((social) => (
                            <a
                                key={social.id}
                                href={social.url || social.value}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.label}
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-red-700 text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                            >
                                {socialIcon(social.platform)}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom copyright bar */}
            <div className="border-t border-blue-900/60 bg-[#1a2544]/60">
                <div className="w-11/12 md:w-4/5 mx-auto py-5 text-center text-xs text-gray-400">
                    <p>
                        Copyright &copy; {new Date().getFullYear()} Riverside Chapel. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
