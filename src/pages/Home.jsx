import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../components/main.css';
import { FaLocationDot } from "react-icons/fa6";
import {
    FaHeadphones, FaUsers, FaMusic, FaChild, FaVideo, FaBible,
    FaBookOpen, FaArrowRight, FaChevronRight
} from 'react-icons/fa';

// --- Image imports ---
import sermon1 from '../assets/sermon1.png';
import sermon2 from '../assets/sermon2.png';
import sermon3 from '../assets/sermon3.png';
import leader1 from '../assets/leader1.png';
import leader2 from '../assets/leader2.png';
import leader3 from '../assets/leader3.png';
import leader4 from '../assets/leader4.png';
import leader5 from '../assets/leader5.png';
import leader6 from '../assets/leader6.png';

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────
const services = [
    { id: 1, service_name: "Adult Bible Class",  date: "Sunday - 9:00 AM",           location: "Kaminda Drive" },
    { id: 2, service_name: "Main Church Class",  date: "Sunday - 10:00 AM",           location: "Kaminda Drive" },
    { id: 3, service_name: "Holy Communion",     date: "Sunday - 1:00 PM | Biweekly", location: "Kaminda Drive" },
];

const sermons = [
    { id: 1, img: sermon1, category: "SERMON",  title: "Finding Peace in the Storm",             date: "June 4, 2025",   speaker: "Pastor K. Mutale" },
    { id: 2, img: sermon2, category: "WORSHIP", title: "Praise Him in the Hard Places",          date: "May 25, 2025",   speaker: "Pastor J. Banda" },
    { id: 3, img: sermon3, category: "TEACHING",title: "Building a Strong Foundation in Christ", date: "May 11, 2025",   speaker: "Elder T. Phiri" },
];

const guides = [
    { id: 1, tag: "TEACHING", title: "Building a Prayer Life That Lasts",      desc: "Practical steps to deepen your daily communion with God.",          date: "May 30, 2025", author: "Pastor K. Mutale" },
    { id: 2, tag: "ARTICLE",  title: "Raising Your Community With Purpose",    desc: "How small groups grow the church and deepen relationships.",        date: "May 20, 2025", author: "Elder T. Phiri"   },
    { id: 3, tag: "TEACHING", title: "Understanding the Great Commission",     desc: "What it means to go and make disciples in your context.",           date: "May 10, 2025", author: "Deacon M. Mwale"  },
    { id: 4, tag: "ARTICLE",  title: "Walking in Obedience Through Trials",    desc: "A biblical guide to maintaining faith in difficult seasons.",       date: "Apr  28, 2025", author: "Pastor J. Banda"   },
];

const ministriesIcons = [
    { id: 1, icon: <FaUsers className="text-3xl text-red-700" />,    name: "Men's Ministry",           desc: "Brotherhood, accountability and spiritual growth." },
    { id: 2, icon: <FaUsers className="text-3xl text-red-700" />,    name: "Women's Ministry",         desc: "Empowering women to live out their calling in Christ." },
    { id: 3, icon: <FaChild className="text-3xl text-red-700" />,    name: "Children's Ministry",      desc: "Nurturing young hearts with the love of God." },
    { id: 4, icon: <FaBible className="text-3xl text-red-700" />,    name: "Young People's Ministry",  desc: "Equipping the next generation to lead with faith." },
    { id: 5, icon: <FaMusic className="text-3xl text-red-700" />,    name: "Music Ministry",           desc: "Leading the congregation in heartfelt praise and worship." },
    { id: 6, icon: <FaVideo className="text-3xl text-red-700" />,    name: "Media Ministry",           desc: "Capturing and broadcasting the message of the gospel." },
    { id: 7, icon: <FaBookOpen className="text-3xl text-red-700" />, name: "Bible Study",              desc: "In-depth study of the Word for spiritual maturity." },
    { id: 8, icon: <FaHeadphones className="text-3xl text-red-700"/>,name: "Outreach Ministry",        desc: "Sharing the love of Christ with our surrounding community." },
];

const leaders = [
    { id: 1, img: leader1, name: "Pastor K. Mutale",   role: "Senior Pastor" },
    { id: 2, img: leader2, name: "Pastor J. Banda",    role: "Associate Pastor" },
    { id: 3, img: leader3, name: "Elder T. Phiri",     role: "Elder" },
    { id: 4, img: leader4, name: "Deacon M. Mwale",    role: "Deacon" },
    { id: 5, img: leader5, name: "Sis. G. Tembo",      role: "Women's Ministry Lead" },
    { id: 6, img: leader6, name: "Bro. C. Kasonde",    role: "Youth Leader" },
];

// ─────────────────────────────────────────────
// Section title component
// ─────────────────────────────────────────────
const SectionTitle = ({ tag, title, subtitle }) => (
    <div className="text-center mb-10">
        {tag && <p className="text-xs text-red-600 font-bold uppercase tracking-widest mb-1">{tag}</p>}
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 uppercase tracking-wide">{title}</h2>
        {subtitle && <p className="mt-2 text-gray-500 text-sm max-w-lg mx-auto">{subtitle}</p>}
    </div>
);

// ─────────────────────────────────────────────
// Membership tabs
// ─────────────────────────────────────────────
const MembershipSection = () => {
    const [tab, setTab] = useState('login');

    return (
        <div className="w-full bg-gray-50 py-20">
            <div className="w-11/12 md:w-4/5 mx-auto">
                <SectionTitle
                    title="Membership"
                    subtitle="Join our community and stay connected with everything happening at Riverside Chapel."
                />

                {/* Tab switcher */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex border border-gray-200 rounded overflow-hidden text-sm font-semibold">
                        <button
                            onClick={() => setTab('login')}
                            className={`px-8 py-3 transition-colors ${tab === 'login' ? 'bg-red-700 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                            Member Login
                        </button>
                        <button
                            onClick={() => setTab('register')}
                            className={`px-8 py-3 transition-colors ${tab === 'register' ? 'bg-red-700 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                            Want to be a Member?
                        </button>
                    </div>
                </div>

                {/* Login form */}
                {tab === 'login' && (
                    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg p-8">
                        <h3 className="text-lg font-bold text-gray-800 mb-6">Sign in to your account</h3>
                        <div className="flex flex-col gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</label>
                                <input type="email" placeholder="your@email.com"
                                    className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Password</label>
                                <input type="password" placeholder="••••••••"
                                    className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                            </div>
                            <button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 rounded text-sm uppercase tracking-wider transition-colors mt-2">
                                Sign In
                            </button>
                        </div>
                    </div>
                )}

                {/* Register form */}
                {tab === 'register' && (
                    <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-lg p-8">
                        <h3 className="text-lg font-bold text-gray-800 mb-6">Become a member</h3>
                        <div className="flex flex-col gap-4">
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">First Name</label>
                                    <input type="text" placeholder="John"
                                        className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Last Name</label>
                                    <input type="text" placeholder="Doe"
                                        className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</label>
                                <input type="email" placeholder="your@email.com"
                                    className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Phone Number</label>
                                <input type="tel" placeholder="+260 ..."
                                    className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Which ministry are you interested in?</label>
                                <select className="w-full border border-gray-300 rounded px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-red-500 bg-white">
                                    <option value="">Select a ministry...</option>
                                    <option>Men's Ministry</option>
                                    <option>Women's Ministry</option>
                                    <option>Children's Ministry</option>
                                    <option>Young People's Ministry</option>
                                    <option>Music Ministry</option>
                                    <option>Media Ministry</option>
                                    <option>Outreach Ministry</option>
                                </select>
                            </div>
                            <button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 rounded text-sm uppercase tracking-wider transition-colors mt-2">
                                Submit Application
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────
// Main Home Component
// ─────────────────────────────────────────────
const Home = () => {
    return (
        <>
            {/* ── Hero ─────────────────────────────── */}
            <div className="h-[380px] md:h-[480px] w-full" id="hero">
                <div className="w-full h-full flex flex-col items-center justify-center text-center px-4"
                     style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>
                    <h1 className="text-4xl md:text-6xl uppercase font-extrabold text-white tracking-wide">
                        Riverside Chapel
                    </h1>
                    <div className="h-0.5 w-16 bg-red-500 mx-auto my-5"></div>
                    <p className="text-base md:text-lg text-gray-200 font-medium">
                        We preach Christ and Him Crucified<br />
                        <span className="font-semibold text-white">1 Corinthians 1:23</span>
                    </p>
                </div>
            </div>

            {/* ── Welcome + Service Times ───────────── */}
            <div className="w-11/12 md:w-4/5 mx-auto my-20">
                <div className="flex flex-col md:flex-row md:gap-x-16 gap-y-12">
                    <div className="w-full md:w-1/2">
                        <p className="text-red-700 font-bold uppercase text-center text-sm tracking-widest mb-6">
                            Welcome to Riverside Chapel
                        </p>
                        <p className="text-gray-600 text-base leading-relaxed text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium atque cupiditate quas
                            modi repellat voluptas sint velit soluta natus consectetur iste vero doloremque repellendus
                            quasi enim autem id sapiente, eos excepturi ipsam voluptatem ab, quia delectus asperiores?
                            Maiores ipsa exercitationem adipisci in, hic alias sit rem blanditiis earum ipsum voluptatibus.
                        </p>
                        <Link to="/about#top">
                            <button className="mt-8 py-4 w-full bg-red-700 hover:bg-red-800 text-white font-bold uppercase tracking-wider text-sm transition-colors">
                                More About Riverside Chapel
                            </button>
                        </Link>
                    </div>
                    <div className="w-full md:w-1/2">
                        {services.map((s) => (
                            <div key={s.id} className="py-5 border-b border-gray-200 first:border-t first:border-gray-200">
                                <p className="text-red-700 font-bold uppercase text-sm tracking-wide">{s.service_name}</p>
                                <p className="mt-1 text-gray-600 text-sm">{s.date}</p>
                                <p className="mt-0.5 text-gray-400 text-xs flex items-center gap-1.5">
                                    <FaLocationDot className="text-red-400" /> {s.location}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Recent Sermons ────────────────────── */}
            <div className="w-full bg-white py-16">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        tag="Listen & Watch"
                        title="Recent Sermons"
                        subtitle="Catch up on our latest messages and be encouraged in your walk with God."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {sermons.map(s => (
                            <div key={s.id} className="rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                                <div className="relative h-48 overflow-hidden">
                                    <img src={s.img} alt={s.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <span className="absolute top-3 left-3 bg-red-700 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                                        {s.category}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-gray-800 text-base leading-snug mb-1">{s.title}</h3>
                                    <p className="text-gray-400 text-xs mb-1">{s.date}</p>
                                    <p className="text-gray-500 text-xs mb-4">{s.speaker}</p>
                                    <button className="flex items-center gap-2 text-red-700 text-xs font-bold uppercase tracking-wide hover:gap-3 transition-all">
                                        <FaHeadphones /> Listen Now <FaChevronRight className="text-[10px]" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link to="/sermons">
                            <button className="px-8 py-3 border-2 border-red-700 text-red-700 font-bold text-sm uppercase tracking-wider hover:bg-red-700 hover:text-white transition-colors rounded">
                                View All Sermons
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Guides & Resources ───────────────── */}
            <div className="w-full bg-gray-50 py-16">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        tag="Grow in Faith"
                        title="Guides & Resources"
                        subtitle="Practical teachings and articles to help you and your Chapel grow."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {guides.map(g => (
                            <div key={g.id}
                                className="bg-white border border-gray-100 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col gap-2 cursor-pointer group">
                                <span className={`text-xs font-bold px-2 py-0.5 rounded w-fit uppercase tracking-wide ${g.tag === 'TEACHING' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                                    {g.tag}
                                </span>
                                <h3 className="font-bold text-gray-800 text-base leading-snug group-hover:text-red-700 transition-colors">{g.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{g.desc}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <p className="text-gray-400 text-xs">{g.date} · {g.author}</p>
                                    <FaArrowRight className="text-red-600 text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Our Ministries ────────────────────── */}
            <div className="w-full bg-white py-16">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        tag="Get Involved"
                        title="Our Ministries"
                        subtitle="Find your community and serve with purpose. We have a place for everyone."
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {ministriesIcons.map(m => (
                            <div key={m.id}
                                className="border border-gray-100 rounded-lg p-5 text-center hover:shadow-md hover:border-red-100 transition-all group cursor-pointer">
                                <div className="mb-3 flex justify-center">{m.icon}</div>
                                <p className="font-bold text-gray-800 text-sm mb-1">{m.name}</p>
                                <p className="text-gray-500 text-xs leading-relaxed">{m.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link to="/ministries">
                            <button className="px-8 py-3 border-2 border-red-700 text-red-700 font-bold text-sm uppercase tracking-wider hover:bg-red-700 hover:text-white transition-colors rounded">
                                View All Ministries
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── CTA Banner ───────────────────────── */}
            <div className="w-full bg-gray-900 py-16 text-center">
                <div className="w-11/12 md:w-3/5 mx-auto">
                    <p className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3">You are welcome here</p>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-white uppercase leading-tight mb-5">
                        Let's worship together<br />as one body
                    </h2>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        We would love to have you join us this Sunday. Whether you are new or have been attending for years,
                        there is always a seat for you at Riverside Chapel.
                    </p>
                    <button className="bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 uppercase tracking-wider text-sm transition-colors rounded">
                        Join Us Every Sunday
                    </button>
                </div>
            </div>

            {/* ── Leadership Team ───────────────────── */}
            <div className="w-full bg-white py-16">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        tag="Meet the Team"
                        title="Our Leadership Team"
                        subtitle="Our pastors, elders, and deacons are committed to shepherding this congregation with love."
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {leaders.map(l => (
                            <div key={l.id} className="group text-center">
                                <div className="relative overflow-hidden rounded-lg mb-3">
                                    <img src={l.img} alt={l.name}
                                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <p className="font-bold text-gray-800 text-sm">{l.name}</p>
                                <p className="text-red-600 text-xs font-semibold uppercase tracking-wide mt-0.5">{l.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Membership ───────────────────────── */}
            <MembershipSection />
        </>
    );
};

export default Home;