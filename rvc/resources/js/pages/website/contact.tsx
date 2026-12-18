import { usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import '@/components/main.css';
import {
    FaPhone,
    FaEnvelope,
    FaDirections,
    FaMapMarkerAlt,
    FaClock,
    FaPaperPlane,
    FaCheckCircle,
} from 'react-icons/fa';

const DEFAULT_MAP_EMBED_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4802.750927880189!2d28.23527467592093!3d-12.789142487509514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x196ce64779005fa9%3A0x6af3c34b3a1fc30b!2sRiverside%20Chapel!5e1!3m2!1sen!2szm!4v1797632433129!5m2!1sen!2szm';

const DEFAULT_DIRECTIONS_URL =
    'https://www.google.com/maps/dir/?api=1&destination=Riverside+Chapel+Kitwe+Zambia';

const serviceTimes = [
    { name: 'Sunday Bible Class', time: '9:00 AM' },
    { name: 'Main Worship Service', time: '10:00 AM' },
    { name: 'Holy Communion', time: '1:00 PM (Biweekly)' },
    { name: 'Midweek Prayer', time: 'Wed – 6:00 PM' },
];

const Contact = () => {
    const { contactDetails } = usePage().props;
    const [submitted, setSubmitted] = useState(false);

    const phones = contactDetails?.phones ?? [];
    const emails = contactDetails?.emails ?? [];
    const primaryAddress =
        contactDetails?.addresses?.[0]?.value ?? 'Kaminda Drive, Riverside, Kitwe, Zambia';
    const primaryPhone = phones[0];

    const mapEmbedRecord = contactDetails?.links?.find(
        (item) => item.platform === 'google_maps_embed',
    );
    const mapEmbedUrl = mapEmbedRecord?.url || mapEmbedRecord?.value || DEFAULT_MAP_EMBED_URL;

    const directionsRecord = contactDetails?.links?.find(
        (item) => item.platform === 'google_maps_directions',
    );
    const directionsUrl =
        directionsRecord?.url || directionsRecord?.value || DEFAULT_DIRECTIONS_URL;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="w-full bg-white text-gray-800 font-sans">
            {/* Contact Info Cards */}
            <section className="py-16 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Phone Numbers */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
                            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#24335c] flex items-center justify-center mb-4">
                                <FaPhone className="text-lg" />
                            </div>
                            <h2 className="text-base font-bold text-gray-900 mb-1">Phone Numbers</h2>
                            <p className="text-xs text-gray-500 mb-4">
                                Call or reach out to our church team during the week.
                            </p>
                            <ul className="space-y-3 mt-auto">
                                {phones.map((item) => (
                                    <li
                                        key={item.id}
                                        className="border-t border-gray-100 pt-3 first:border-t-0 first:pt-0"
                                    >
                                        <span className="block text-[11px] font-semibold uppercase text-gray-400">
                                            {item.label}
                                        </span>
                                        <a
                                            href={item.url || `tel:${item.value.replace(/\s+/g, '')}`}
                                            className="text-sm font-semibold text-[#24335c] hover:text-[#a81d1d] transition-colors"
                                        >
                                            {item.value}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Email Addresses */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
                            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#24335c] flex items-center justify-center mb-4">
                                <FaEnvelope className="text-lg" />
                            </div>
                            <h2 className="text-base font-bold text-gray-900 mb-1">Email Us</h2>
                            <p className="text-xs text-gray-500 mb-4">
                                Send us an email anytime and we will respond as soon as possible.
                            </p>
                            <ul className="space-y-3 mt-auto">
                                {emails.map((item) => (
                                    <li
                                        key={item.id}
                                        className="border-t border-gray-100 pt-3 first:border-t-0 first:pt-0"
                                    >
                                        <span className="block text-[11px] font-semibold uppercase text-gray-400">
                                            {item.label}
                                        </span>
                                        <a
                                            href={item.url || `mailto:${item.value}`}
                                            className="text-sm font-semibold text-[#24335c] hover:text-[#a81d1d] transition-colors break-all"
                                        >
                                            {item.value}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Physical Address & Directions */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
                            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#24335c] flex items-center justify-center mb-4">
                                <FaMapMarkerAlt className="text-lg" />
                            </div>
                            <h2 className="text-base font-bold text-gray-900 mb-1">Visit Us</h2>
                            <p className="text-xs text-gray-500 mb-4">
                                Join us in person for worship and fellowship in Kitwe.
                            </p>
                            <p className="text-sm font-semibold text-gray-900 mb-4">
                                {primaryAddress}
                            </p>
                            <a
                                href={directionsUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#a81d1d] hover:bg-[#8f1919] text-white text-xs font-bold uppercase rounded transition-colors"
                            >
                                <FaDirections className="text-sm" />
                                Get Directions
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Map & Directions Section */}
            <section className="py-16 bg-gray-50/70 border-y border-gray-100">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                                Find Us on the Map
                            </h2>
                            <p className="mt-1 text-gray-500 text-sm">{primaryAddress}</p>
                        </div>
                        <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase rounded transition-colors shrink-0"
                        >
                            <FaDirections className="text-sm" />
                            Open Directions in Google Maps
                        </a>
                    </div>

                    <div className="w-full h-[380px] md:h-[440px] bg-white border border-gray-200 rounded-lg overflow-hidden">
                        {mapEmbedUrl ? (
                            <iframe
                                title="Riverside Chapel Location Map"
                                src={mapEmbedUrl}
                                className="w-full h-full border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 bg-gray-50">
                                <div className="w-14 h-14 rounded-full bg-blue-50 text-[#24335c] flex items-center justify-center mb-4">
                                    <FaMapMarkerAlt className="text-2xl" />
                                </div>
                                <h3 className="text-base font-bold text-gray-900">
                                    Google Map Embed Placeholder
                                </h3>
                                <p className="text-xs text-gray-500 mt-1 max-w-md leading-relaxed">
                                    Add your Google Maps embed URL to the{' '}
                                    <code className="bg-gray-200/70 text-gray-800 px-1.5 py-0.5 rounded">
                                        google_maps_embed
                                    </code>{' '}
                                    row in{' '}
                                    <code className="bg-gray-200/70 text-gray-800 px-1.5 py-0.5 rounded">
                                        contact_details
                                    </code>{' '}
                                    to display the interactive map here.
                                </p>
                                <a
                                    href={directionsUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white text-xs font-bold uppercase rounded transition-colors"
                                >
                                    <FaDirections className="text-sm" />
                                    Get Directions Now
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Contact Form & Service Times */}
            <section className="py-16 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Message Form */}
                    <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">Send Us a Message</h2>
                        <p className="text-xs text-gray-500 mb-6">
                            Have a question, prayer request, or need more information? Fill out the form below.
                        </p>

                        {submitted ? (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                                <FaCheckCircle className="text-green-600 text-2xl mx-auto mb-2" />
                                <h3 className="text-sm font-bold text-gray-900">Message Received</h3>
                                <p className="text-xs text-gray-600 mt-1">
                                    Thank you for reaching out to Riverside Chapel. Our team will get back to you soon.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-4 px-5 py-2 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white text-xs font-bold uppercase rounded transition-colors"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Your full name"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="your@email.com"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="+260 97..."
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Planning a Visit, Prayer Request"
                                            className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Message *
                                    </label>
                                    <textarea
                                        rows={5}
                                        required
                                        placeholder="How can we help you?"
                                        className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 bg-[#a81d1d] hover:bg-[#8f1919] text-white font-bold text-xs uppercase rounded transition-colors"
                                >
                                    <FaPaperPlane className="text-xs" />
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Service Times Sidebar */}
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2.5 mb-4">
                                <FaClock className="text-[#a81d1d] text-base" />
                                <h3 className="text-base font-bold text-gray-900">Service Times</h3>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed mb-6">
                                All are welcome to join our weekly services and midweek prayer gatherings.
                            </p>
                            <ul className="space-y-3 text-xs">
                                {serviceTimes.map((service) => (
                                    <li
                                        key={service.name}
                                        className="flex justify-between items-center border-b border-gray-200 pb-3 last:border-b-0 last:pb-0"
                                    >
                                        <span className="font-semibold text-gray-800">{service.name}</span>
                                        <span className="text-[#a81d1d] font-semibold">{service.time}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {primaryPhone && (
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <p className="text-xs font-semibold text-gray-900 mb-1">
                                    Need immediate assistance?
                                </p>
                                <p className="text-xs text-gray-500 mb-3">
                                    Call our church office directly or use the WhatsApp button in the
                                    corner.
                                </p>
                                <a
                                    href={
                                        primaryPhone.url ||
                                        `tel:${primaryPhone.value.replace(/\s+/g, '')}`
                                    }
                                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase rounded transition-colors"
                                >
                                    <FaPhone className="text-xs" />
                                    Call {primaryPhone.value}
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
