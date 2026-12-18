import { Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaArrowRight,
    FaCalendarPlus,
} from 'react-icons/fa';

interface ChurchEvent {
    id: number;
    month: string;
    day: string;
    fullDate: string;
    time: string;
    location: string;
    category: string;
    title: string;
    desc: string;
    calendarStart: string;
    calendarEnd: string;
}

const featuredEvent: ChurchEvent = {
    id: 1,
    month: 'JAN',
    day: '18',
    fullDate: 'Sunday, January 18, 2027',
    time: '9:00 AM – 1:00 PM',
    location: 'Main Sanctuary, Kaminda Drive, Riverside, Kitwe',
    category: 'Worship',
    title: 'New Year Thanksgiving & Dedication Service',
    desc: 'Join the entire Riverside Chapel family for a special morning of worship, Scripture, prayer, and dedicating the new year to the Lord together. Fellowship refreshments will follow after the service.',
    calendarStart: '20270118T070000Z',
    calendarEnd: '20270118T110000Z',
};

const upcomingEvents: ChurchEvent[] = [
    {
        id: 2,
        month: 'JAN',
        day: '24',
        fullDate: 'Saturday, January 24, 2027',
        time: '2:00 PM – 5:00 PM',
        location: 'Youth Hall, Riverside Chapel',
        category: 'Youth',
        title: 'Youth & Young Adults Fellowship',
        desc: 'An afternoon of biblical discussion, worship, games, and mentoring for teens and young adults.',
        calendarStart: '20270124T120000Z',
        calendarEnd: '20270124T150000Z',
    },
    {
        id: 3,
        month: 'FEB',
        day: '07',
        fullDate: 'Saturday, February 7, 2027',
        time: '8:30 AM – 12:30 PM',
        location: 'Riverside Community & Kitwe Central',
        category: 'Outreach',
        title: 'Community Outreach & Care Drive',
        desc: 'Partner with our Outreach & Missions team as we visit local families, share the gospel, and distribute food parcels.',
        calendarStart: '20270207T063000Z',
        calendarEnd: '20270207T103000Z',
    },
    {
        id: 4,
        month: 'FEB',
        day: '14',
        fullDate: 'Saturday, February 14, 2027',
        time: '9:30 AM – 12:00 PM',
        location: 'Fellowship Hall, Riverside Chapel',
        category: 'Fellowship',
        title: "Women's Prayer Breakfast",
        desc: 'A warm morning of encouragement in the Word, intercessory prayer, and sisterhood over breakfast.',
        calendarStart: '20270214T073000Z',
        calendarEnd: '20270214T100000Z',
    },
    {
        id: 5,
        month: 'FEB',
        day: '21',
        fullDate: 'Saturday, February 21, 2027',
        time: '7:00 AM – 9:30 AM',
        location: 'Main Sanctuary, Riverside Chapel',
        category: 'Fellowship',
        title: "Men's Leadership & Iron Sharpens Iron",
        desc: 'Equipping men to lead faithfully in their homes, workplaces, and the local church through Scripture and accountability.',
        calendarStart: '20270221T050000Z',
        calendarEnd: '20270221T073000Z',
    },
    {
        id: 6,
        month: 'MAR',
        day: '05',
        fullDate: 'Friday, March 5, 2027',
        time: '6:00 PM – 8:30 PM',
        location: 'Main Sanctuary, Riverside Chapel',
        category: 'Worship',
        title: 'Evening of Praise & Prayer',
        desc: 'Gather as a congregation for an unhurried evening of hymns, acoustic worship, and united prayer for Kitwe and Zambia.',
        calendarStart: '20270305T160000Z',
        calendarEnd: '20270305T183000Z',
    },
    {
        id: 7,
        month: 'MAR',
        day: '13',
        fullDate: 'Saturday, March 13, 2027',
        time: '9:00 AM – 1:00 PM',
        location: 'Classroom Block, Riverside Chapel',
        category: 'Bible Study',
        title: 'Foundations of Faith Seminar',
        desc: 'A half-day Bible seminar walking through core Christian doctrine—ideal for new believers and prospective members.',
        calendarStart: '20270313T070000Z',
        calendarEnd: '20270313T110000Z',
    },
];

const weeklySchedule = [
    {
        name: 'Sunday Bible Class',
        day: 'Every Sunday',
        time: '9:00 AM',
        desc: 'Interactive Scripture study for adults, youth, and children before the main service.',
    },
    {
        name: 'Main Worship Service',
        day: 'Every Sunday',
        time: '10:00 AM',
        desc: 'Christ-centered corporate worship, congregational singing, and expository preaching.',
    },
    {
        name: 'Holy Communion',
        day: 'Biweekly Sunday',
        time: '1:00 PM',
        desc: "Remembering the Lord's death and resurrection together around the communion table.",
    },
    {
        name: 'Midweek Prayer',
        day: 'Every Wednesday',
        time: '6:00 PM',
        desc: 'Midweek Bible encouragement and corporate prayer for our church and community.',
    },
];

const categories = ['All', 'Worship', 'Youth', 'Outreach', 'Fellowship', 'Bible Study'];

const buildGoogleCalendarUrl = (ev: ChurchEvent) => {
    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: `${ev.title} — Riverside Chapel`,
        dates: `${ev.calendarStart}/${ev.calendarEnd}`,
        details: ev.desc,
        location: ev.location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const Events = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredEvents =
        activeCategory === 'All'
            ? upcomingEvents
            : upcomingEvents.filter((ev) => ev.category === activeCategory);

    return (
        <div className="w-full bg-white text-gray-800 font-sans" id="events">
            {/* Page Header & Featured Upcoming Event */}
            <section className="pt-12 pb-16 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="mb-10 pb-6 border-b border-gray-100">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                            Events
                        </h1>
                        <p className="mt-2 text-sm text-gray-500 max-w-2xl">
                            Stay up to date with upcoming services, fellowship gatherings, and
                            outreach across our church family.
                        </p>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                            Next Highlight Gathering
                        </h2>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
                        {/* Left date panel */}
                        <div className="md:col-span-4 bg-[#24335c] text-white p-8 flex flex-col items-center justify-center text-center">
                            <span className="text-xs font-bold uppercase text-red-300">
                                {featuredEvent.month}
                            </span>
                            <span className="text-5xl md:text-6xl font-extrabold leading-none my-2">
                                {featuredEvent.day}
                            </span>
                            <span className="text-xs text-gray-300 mt-1">
                                {featuredEvent.fullDate}
                            </span>
                            <span className="mt-4 inline-block text-white text-sm font-semibold">
                                {featuredEvent.category}
                            </span>
                        </div>

                        {/* Right details */}
                        <div className="md:col-span-8 p-8 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                                    {featuredEvent.title}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                    {featuredEvent.desc}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 mb-6">
                                    <p className="flex items-center gap-2.5">
                                        <FaClock className="text-[#a81d1d] shrink-0" />
                                        <span>{featuredEvent.time}</span>
                                    </p>
                                    <p className="flex items-center gap-2.5">
                                        <FaMapMarkerAlt className="text-[#a81d1d] shrink-0" />
                                        <span>{featuredEvent.location}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-gray-100">
                                <a
                                    href={buildGoogleCalendarUrl(featuredEvent)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#a81d1d] hover:bg-[#8f1919] text-white text-xs font-bold uppercase rounded transition-colors"
                                >
                                    <FaCalendarPlus className="text-sm" />
                                    Add to Google Calendar
                                </a>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white text-xs font-bold uppercase rounded transition-colors"
                                >
                                    Inquire / Plan to Attend
                                    <FaArrowRight className="text-[10px]" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upcoming Events List with Filter */}
            <section className="py-16 bg-gray-50/70 border-y border-gray-100">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                                Upcoming Events
                            </h2>
                            <p className="mt-1 text-gray-500 text-sm">
                                Browse upcoming church activities by ministry or category.
                            </p>
                        </div>

                        {/* Category filter buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => {
                                const active = activeCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors border ${
                                            active
                                                ? 'bg-[#24335c] text-white border-[#24335c]'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-[#24335c] hover:text-[#24335c]'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {filteredEvents.length === 0 ? (
                        <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
                            <FaCalendarAlt className="text-2xl text-gray-400 mx-auto mb-3" />
                            <p className="text-sm font-semibold text-gray-800">
                                No events in this category right now.
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Check back soon or view all upcoming church events.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredEvents.map((ev) => (
                                <article
                                    key={ev.id}
                                    className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Top row: Date box + Category pill */}
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <div className="w-14 h-14 rounded-lg bg-[#24335c] text-white flex flex-col items-center justify-center shrink-0">
                                                <span className="text-[10px] font-bold uppercase text-red-300 leading-none">
                                                    {ev.month}
                                                </span>
                                                <span className="text-xl font-extrabold leading-tight">
                                                    {ev.day}
                                                </span>
                                            </div>
                                            <span className="text-blue-800 text-sm font-bold uppercase">
                                                {ev.category}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">
                                            {ev.title}
                                        </h3>
                                        <p className="text-xs text-gray-600 leading-relaxed mb-4">
                                            {ev.desc}
                                        </p>

                                        <div className="space-y-1.5 text-xs text-gray-500 mb-5">
                                            <p className="flex items-center gap-2">
                                                <FaClock className="text-[#a81d1d] shrink-0 text-[11px]" />
                                                <span>
                                                    {ev.fullDate} • {ev.time}
                                                </span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-[#a81d1d] shrink-0 text-[11px]" />
                                                <span>{ev.location}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                                        <a
                                            href={buildGoogleCalendarUrl(ev)}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#a81d1d] hover:text-[#8f1919] uppercase"
                                        >
                                            <FaCalendarPlus className="text-xs" />
                                            Add to Calendar
                                        </a>
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#24335c] hover:underline"
                                        >
                                            Details <FaArrowRight className="text-[10px]" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Weekly Regular Gatherings */}
            <section className="py-16 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                            Weekly Gatherings
                        </h2>
                        <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
                            In addition to special events, we meet regularly each week for worship,
                            Scripture, and prayer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {weeklySchedule.map((item) => (
                            <div
                                key={item.name}
                                className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between"
                            >
                                <div>
                                    <span className="inline-block text-[11px] font-bold uppercase text-[#a81d1d] mb-2">
                                        {item.day}
                                    </span>
                                    <h3 className="font-bold text-gray-900 text-base mb-1">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm font-bold text-[#24335c] mb-3">
                                        {item.time}
                                    </p>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-14 text-center max-w-xl mx-auto bg-gray-50 border border-gray-200 rounded-xl p-8">
                        <h3 className="text-base font-bold text-gray-900 mb-1">
                            Have an event announcement or question?
                        </h3>
                        <p className="text-xs text-gray-500 mb-6">
                            Reach out to our church office for more details or to coordinate a
                            ministry gathering.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block px-8 py-3 bg-[#a81d1d] hover:bg-[#8f1919] text-white text-xs font-bold uppercase rounded transition-colors"
                        >
                            Contact the Office
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
