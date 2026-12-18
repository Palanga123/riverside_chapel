import { usePage } from '@inertiajs/react';
import { FaWhatsapp } from 'react-icons/fa';

const Whatsapp = () => {
    const { contactDetails } = usePage().props;
    const whatsapp = contactDetails?.whatsapp;

    if (!whatsapp || !whatsapp.show_on_landing) {
        return null;
    }

    const href =
        whatsapp.url ||
        `https://wa.me/${whatsapp.value.replace(/[^\d]/g, '')}?text=${encodeURIComponent('Hello Riverside Chapel, I would like to get in touch.')}`;

    return (
        <div className="w-11/12 md:w-4/5 mx-auto">
            <div className="h-10 md:h-14 fixed right-4 bottom-6 w-full flex flex-row-reverse pointer-events-none">
                <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={whatsapp.label || 'Chat on WhatsApp'}
                    className="pointer-events-auto w-10 md:w-14 h-10 md:h-14 rounded-full bg-green-600 hover:bg-green-500 duration-500 flex items-center justify-center text-white md:text-xl"
                >
                    <FaWhatsapp />
                </a>
            </div>
        </div>
    );
};

export default Whatsapp;
