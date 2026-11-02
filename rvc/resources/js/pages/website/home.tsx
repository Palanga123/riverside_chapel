import { Link } from '@inertiajs/react';
import { useState } from 'react';
import '@/components/main.css';
import {
    FaHeadphones, FaUsers, FaHeart, FaFire, FaChild, FaMusic,
    FaGlobe, FaUserFriends, FaBookOpen, FaArrowRight, FaChevronRight,
    FaIdCard, FaPhone, FaEnvelope
} from 'react-icons/fa';

// --- Image imports ---
import sermon1 from '@/assets/sermon1.png';
import sermon2 from '@/assets/sermon2.png';
import sermon3 from '@/assets/sermon3.png';
import leader1 from '@/assets/leader1.png';
import leader2 from '@/assets/leader2.png';
import leader3 from '@/assets/leader3.png';
import leader4 from '@/assets/leader4.png';
import leader5 from '@/assets/leader5.png';
import sanctuaryPhoto from '@/assets/pexels-nikko-tan-12261-133699.jpg';

// ─────────────────────────────────────────────
// Data Definitions matching design mockup
// ─────────────────────────────────────────────
const sermons = [
    {
        id: 1,
        img: sermon1,
        category: "FAITH",
        title: "Faith Against All Odds: Living with Hope",
        speaker: "Pastor John Smith",
        date: "May 14, 2025",
        desc: "How trusting in God's promises transforms our perspective during life's most challenging seasons."
    },
    {
        id: 2,
        img: sermon2,
        category: "WORSHIP",
        title: "The Power of Praise in the Storm",
        speaker: "Rev. David Thompson",
        date: "May 7, 2025",
        desc: "Discovering how genuine worship unlocks breakthrough and peace even when surrounded by trials."
    },
    {
        id: 3,
        img: sermon3,
        category: "TEACHING",
        title: "Walking in Love: The Mark of a Christian",
        speaker: "Pastor Michael Brown",
        date: "April 30, 2025",
        desc: "Understanding the selfless love of Christ and how it defines our daily witness and relationships."
    },
];

const articles = [
    {
        id: 1,
        tag: "THEOLOGY",
        title: "Building a Strong Prayer Life",
        author: "Pastor Thompson",
        date: "May 2, 2025",
        readTime: "5 min read",
        desc: "Discover practical biblical principles on how to deepen and sustain a meaningful daily communion with God through all seasons of life."
    },
    {
        id: 2,
        tag: "COMMUNITY",
        title: "Serving Your Community with Purpose",
        author: "Deacon Martinez",
        date: "April 24, 2025",
        readTime: "4 min read",
        desc: "How small acts of kindness and dedicated community outreach can transform lives and reflect the selfless love of Jesus Christ."
    },
    {
        id: 3,
        tag: "FAITH",
        title: "Understanding God's Grace",
        author: "Pastor John Smith",
        date: "April 16, 2025",
        readTime: "6 min read",
        desc: "A deep dive into the boundless and unmerited grace of God that restores, renews, and equips us for holy and joyful living."
    },
    {
        id: 4,
        tag: "YOUTH",
        title: "Raising Children in Faith",
        author: "Elder Michael Brown",
        date: "April 9, 2025",
        readTime: "5 min read",
        desc: "Practical encouragement and biblical guidance for parents seeking to cultivate a godly foundation in their children's hearts."
    },
];

const ministries = [
    {
        id: 1,
        icon: <FaUsers className="text-xl text-[#24335c]" />,
        name: "Men's Ministry",
        desc: "Building strong men of faith, integrity, and spiritual leadership in homes and communities.",
        leader: "Elder Thomas"
    },
    {
        id: 2,
        icon: <FaHeart className="text-xl text-[#24335c]" />,
        name: "Women's Ministry",
        desc: "Empowering women to grow in discipleship, prayer, and sisterhood in Christ.",
        leader: "Sarah Wilson"
    },
    {
        id: 3,
        icon: <FaFire className="text-xl text-[#24335c]" />,
        name: "Youth Ministry",
        desc: "Engaging the next generation with vibrant faith, sound doctrine, and purpose.",
        leader: "Mark Davis"
    },
    {
        id: 4,
        icon: <FaChild className="text-xl text-[#24335c]" />,
        name: "Children's Ministry",
        desc: "Nurturing young hearts with biblical truth, engaging lessons, and joyful care.",
        leader: "Emily Clark"
    },
    {
        id: 5,
        icon: <FaMusic className="text-xl text-[#24335c]" />,
        name: "Music & Worship",
        desc: "Leading the congregation into deep, heartfelt praise and worship each week.",
        leader: "David Taylor"
    },
    {
        id: 6,
        icon: <FaGlobe className="text-xl text-[#24335c]" />,
        name: "Outreach & Missions",
        desc: "Sharing Christ's love through local outreach, evangelism, and charitable community support.",
        leader: "James Anderson"
    },
    {
        id: 7,
        icon: <FaUserFriends className="text-xl text-[#24335c]" />,
        name: "Seniors Fellowship",
        desc: "Honoring and connecting our senior members in fellowship, prayer, and mutual care.",
        leader: "Robert Miller"
    },
    {
        id: 8,
        icon: <FaBookOpen className="text-xl text-[#24335c]" />,
        name: "Bible Study",
        desc: "Systematic, in-depth study of Scripture for discipleship and spiritual growth.",
        leader: "Paul Harris"
    },
];

const leaders = [
    {
        id: 1,
        img: leader1,
        name: "Pastor John Smith",
        role: "Senior Pastor",
        bio: "Pastor John has served Riverside Chapel for over 15 years with a passion for preaching the Word of God and discipling families.",
        email: "john.smith@riverside.org",
        phone: "+260 974 323 234"
    },
    {
        id: 2,
        img: leader2,
        name: "Pastor Sarah Wilson",
        role: "Associate Pastor & Counseling",
        bio: "Dedicated to pastoral care, women's ministry, and fostering supportive community across all generations.",
        email: "sarah.wilson@riverside.org",
        phone: "+260 974 323 235"
    },
    {
        id: 3,
        img: leader3,
        name: "Pastor Michael Brown",
        role: "Youth & Education Pastor",
        bio: "Focusing on mentoring the next generation and leading dynamic youth programs with sound biblical grounding.",
        email: "michael.brown@riverside.org",
        phone: "+260 974 323 236"
    },
    {
        id: 4,
        img: leader4,
        name: "Rev. David Thompson",
        role: "Worship & Arts Director",
        bio: "Passionate about leading heartfelt, Christ-centered worship that invites the congregation into God's presence.",
        email: "david.thompson@riverside.org",
        phone: "+260 974 323 237"
    },
    {
        id: 5,
        img: leader5,
        name: "Deacon Martinez",
        role: "Head of Administration & Outreach",
        bio: "Overseeing church operations, community outreach, and ensuring all visitors feel welcomed and supported.",
        email: "deacon.martinez@riverside.org",
        phone: "+260 974 323 238"
    },
    {
        id: 6,
        img: sanctuaryPhoto,
        name: "Elder Robert Miller",
        role: "Senior Elder & Pastoral Care",
        bio: "Serving the church for over two decades through prayer, elder mentorship, and pastoral visitation.",
        email: "robert.miller@riverside.org",
        phone: "+260 974 323 239"
    },
];

// ─────────────────────────────────────────────
// Reusable Section Title
// ─────────────────────────────────────────────
const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">{title}</h2>
        {subtitle && <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">{subtitle}</p>}
    </div>
);

// ─────────────────────────────────────────────
// Main Home Page Component
// ─────────────────────────────────────────────
const Home = () => {
    // Membership form state
    const [isTransfer, setIsTransfer] = useState(false);
    const [selectedMinistries, setSelectedMinistries] = useState<string[]>([]);

    const toggleMinistry = (min: string) => {
        setSelectedMinistries((prev) =>
            prev.includes(min) ? prev.filter((m) => m !== min) : [...prev, min]
        );
    };

    return (
        <div className="w-full bg-white text-gray-800 font-sans">
            {/* ═════════════════════════════════════════
                1. HERO SECTION
            ═════════════════════════════════════════ */}
            <section
                id="hero"
                className="relative w-full h-[540px] md:h-[620px] flex items-center justify-center text-center bg-gray-900 overflow-hidden"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${sanctuaryPhoto})`,
                        filter: 'brightness(0.68)',
                    }}
                ></div>
                <div className="absolute inset-0 bg-black/40"></div>

                <div className="relative z-10 w-11/12 md:w-3/4 mx-auto text-white px-4">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-md leading-tight">
                        Welcome to Riverside Chapel
                    </h1>
                    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200 font-medium tracking-wide">
                        Preaching Christ Crucified
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/sermons">
                            <button className="w-48 py-3.5 bg-red-700 hover:bg-red-800 text-white font-bold text-xs uppercase tracking-widest rounded transition-all duration-200 shadow-md">
                                Watch Live
                            </button>
                        </Link>
                        <a href="#contact">
                            <button className="w-48 py-3.5 border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold text-xs uppercase tracking-widest rounded transition-all duration-200">
                                Plan a Visit
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* ═════════════════════════════════════════
                2. RECENT SERMONS
            ═════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        title="Recent Sermons"
                        subtitle="Listen to our latest messages and grow deeper in your walk of faith"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {sermons.map((s) => (
                            <div
                                key={s.id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                            >
                                <div className="relative h-48 overflow-hidden bg-gray-100">
                                    <img
                                        src={s.img}
                                        alt={s.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-3 left-3 bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full tracking-wide">
                                        {s.category}
                                    </span>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                                        {s.title}
                                    </h3>
                                    <p className="text-gray-500 text-xs mb-3 font-medium">
                                        {s.speaker} | {s.date}
                                    </p>
                                    <p className="text-gray-600 text-xs leading-relaxed mb-6 flex-grow">
                                        {s.desc}
                                    </p>
                                    <button className="w-full bg-[#a81d1d] hover:bg-[#8f1919] text-white py-2.5 px-4 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors">
                                        <FaHeadphones className="text-sm" />
                                        Listen to Sermon
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/sermons">
                            <button className="px-8 py-2.5 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white font-bold text-xs uppercase tracking-widest rounded transition-colors">
                                View All Sermons
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═════════════════════════════════════════
                3. ARTICLES & RESOURCES
            ═════════════════════════════════════════ */}
            <section id="articles" className="py-20 bg-gray-50/70 border-t border-gray-100">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        title="Articles & Resources"
                        subtitle="Read thought-provoking articles and biblical insights from our leadership team."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {articles.map((art) => (
                            <div
                                key={art.id}
                                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
                            >
                                <div>
                                    <span className="inline-block bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2">
                                        {art.tag}
                                    </span>
                                    <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-red-700 transition-colors">
                                        {art.title}
                                    </h3>
                                    <p className="text-gray-400 text-xs mb-3 font-medium">
                                        By {art.author} • {art.date} • {art.readTime}
                                    </p>
                                    <p className="text-gray-600 text-xs leading-relaxed mb-4">
                                        {art.desc}
                                    </p>
                                </div>
                                <a
                                    href="#articles"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#a81d1d] hover:text-[#8f1919] uppercase tracking-wider"
                                >
                                    Read More <FaArrowRight className="text-[10px]" />
                                </a>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <a
                            href="#articles"
                            className="inline-flex items-center gap-2 text-xs font-bold text-[#24335c] hover:underline uppercase tracking-wider"
                        >
                            View All Articles <FaArrowRight className="text-[10px]" />
                        </a>
                    </div>
                </div>
            </section>

            {/* ═════════════════════════════════════════
                4. OUR MINISTRIES
            ═════════════════════════════════════════ */}
            <section id="ministries" className="py-20 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        title="Our Ministries"
                        subtitle="Find your place to serve, connect, and grow in fellowship"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ministries.map((m) => (
                            <div
                                key={m.id}
                                className="bg-white border border-gray-200 rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-full bg-blue-50 text-[#24335c] mx-auto flex items-center justify-center mb-4">
                                        {m.icon}
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-sm mb-2">{m.name}</h3>
                                    <p className="text-gray-500 text-xs leading-relaxed mb-4">{m.desc}</p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-gray-400 font-medium mb-3">Leader: {m.leader}</p>
                                    <Link href="/ministries">
                                        <button className="w-full py-1.5 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white text-xs font-semibold rounded transition-colors">
                                            Learn More
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA prompt */}
                    <div className="mt-16 text-center max-w-xl mx-auto bg-gray-50 border border-gray-200 rounded-xl p-8">
                        <h4 className="text-base font-bold text-gray-900 mb-1">
                            Interested in serving in a ministry?
                        </h4>
                        <p className="text-xs text-gray-500 mb-6">
                            We believe every believer has unique gifts to share with the body of Christ.
                        </p>
                        <a href="#membership">
                            <button className="px-8 py-3 bg-[#a81d1d] hover:bg-[#8f1919] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-sm">
                                Get Involved
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* ═════════════════════════════════════════
                5. OUR LEADERSHIP TEAM
            ═════════════════════════════════════════ */}
            <section className="py-20 bg-gray-50/70 border-t border-gray-100">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <SectionTitle
                        title="Our Leadership Team"
                        subtitle="Meet the devoted servants guiding and caring for our church family"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {leaders.map((leader) => (
                            <div
                                key={leader.id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                            >
                                <div className="h-56 overflow-hidden bg-gray-100">
                                    <img
                                        src={leader.img}
                                        alt={leader.name}
                                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-bold text-gray-900 text-base">{leader.name}</h3>
                                    <p className="text-xs font-bold text-[#a81d1d] uppercase tracking-wide mt-0.5 mb-3">
                                        {leader.role}
                                    </p>
                                    <p className="text-gray-600 text-xs leading-relaxed mb-4 flex-grow">
                                        {leader.bio}
                                    </p>
                                    <div className="border-t border-gray-100 pt-3 text-[11px] text-gray-500 space-y-1">
                                        <p className="flex items-center gap-2">
                                            <FaEnvelope className="text-[#a81d1d] text-xs shrink-0" />
                                            <span>{leader.email}</span>
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <FaPhone className="text-[#a81d1d] text-xs shrink-0" />
                                            <span>{leader.phone}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═════════════════════════════════════════
                6. MEMBERSHIP SECTION (LOGIN + APPLICATION)
            ═════════════════════════════════════════ */}
            <section id="membership" className="py-20 bg-white">
                <div className="w-11/12 md:w-3/5 max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <div className="w-12 h-12 rounded-full bg-blue-50 text-[#24335c] mx-auto flex items-center justify-center text-xl mb-3">
                            <FaIdCard />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                            Membership
                        </h2>
                        <p className="mt-2 text-gray-500 text-sm">
                            Join our church family and stay connected to our community
                        </p>
                    </div>

                    <div className="space-y-10">
                        {/* Member Login Card */}
                        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                            <div className="text-center mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Member Login</h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    Access church member resources and directory
                                </p>
                            </div>
                            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 max-w-md mx-auto">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-2.5 bg-[#24335c] hover:bg-[#1a2544] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-sm"
                                >
                                    Login
                                </button>
                                <div className="text-center text-[11px] text-gray-500 mt-2">
                                    <a href="#membership" className="hover:underline">
                                        Forgot Password?
                                    </a>
                                </div>
                            </form>
                        </div>

                        {/* Membership Application Card */}
                        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                            <div className="text-center mb-8">
                                <h3 className="text-lg font-bold text-gray-900">Membership Application</h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    We would love to welcome you as a member of Riverside Chapel.
                                </p>
                            </div>

                            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                                {/* Name fields */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            First Name *
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="First Name"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-red-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Last Name *
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Last Name"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-red-500"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email & Phone */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="your@email.com"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-red-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="+260 97..."
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-red-500"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Home Address
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Street Address, Area, City"
                                        className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-red-500"
                                    />
                                </div>

                                {/* Church Background */}
                                <div className="border-t border-gray-100 pt-5">
                                    <label className="block text-xs font-semibold text-gray-700 mb-2">
                                        Are you transferring from another church?
                                    </label>
                                    <div className="flex items-center gap-6 mb-3">
                                        <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="transfer"
                                                checked={isTransfer}
                                                onChange={() => setIsTransfer(true)}
                                                className="text-red-700 focus:ring-red-500"
                                            />
                                            Yes
                                        </label>
                                        <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="transfer"
                                                checked={!isTransfer}
                                                onChange={() => setIsTransfer(false)}
                                                className="text-red-700 focus:ring-red-500"
                                            />
                                            No
                                        </label>
                                    </div>

                                    {isTransfer && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
                                            <div>
                                                <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                                                    Previous Church / Denomination
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. Baptist Church"
                                                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white focus:outline-none focus:border-red-500"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                                                    Reason for Transfer
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. Relocated to Kitwe"
                                                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white focus:outline-none focus:border-red-500"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Ministry Interests */}
                                <div className="border-t border-gray-100 pt-5">
                                    <label className="block text-xs font-semibold text-gray-700 mb-2">
                                        Which ministry are you interested in serving with? (Select all that apply)
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                        {[
                                            "Sunday School / Children",
                                            "Music & Worship",
                                            "Youth & Young Adult",
                                            "Outreach & Missions",
                                            "Hospitality & Ushers",
                                            "Media & Sound"
                                        ].map((min) => (
                                            <label
                                                key={min}
                                                className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer bg-gray-50 hover:bg-gray-100 p-2.5 rounded border border-gray-200"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedMinistries.includes(min)}
                                                    onChange={() => toggleMinistry(min)}
                                                    className="rounded text-red-700 focus:ring-red-500"
                                                />
                                                <span>{min}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Statement of faith agreement */}
                                <div className="pt-2">
                                    <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            required
                                            className="mt-0.5 rounded text-red-700 focus:ring-red-500"
                                        />
                                        <span>
                                            I have read and agree with the Statement of Faith and covenant of Riverside Chapel.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit button */}
                                <button
                                    type="submit"
                                    className="w-full py-3 bg-[#a81d1d] hover:bg-[#8f1919] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-sm"
                                >
                                    Submit Application
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
