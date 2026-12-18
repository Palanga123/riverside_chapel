import { Link } from '@inertiajs/react';
import '@/components/main.css';
import type { MinistryItem } from '@/types';

interface MinistriesProps {
    ministries?: MinistryItem[];
}

const Ministries = ({ ministries = [] }: MinistriesProps) => {
    return (
        <div className="w-full bg-white text-gray-800 font-sans">
            {/* Content */}
            <div className="w-11/12 md:w-4/5 mx-auto pt-12 pb-16">
                <div className="mb-10 pb-6 border-b border-gray-100">
                    <span className="inline-block text-[#a81d1d] text-sm font-bold uppercase mb-2">
                        Serve &amp; Connect
                    </span>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
                        Ministries
                    </h1>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
                        As a church, we have ministries that operate for the growth of individuals.
                        We create space for discipleship, service, and fellowship together.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                    {ministries.map((ministry) => (
                        <Link
                            key={ministry.id}
                            href={`/ministries/${ministry.slug}`}
                            className="rounded overflow-hidden border border-gray-200 flex flex-col hover:border-[#24335c] transition-colors"
                        >
                            {ministry.image_path ? (
                                <img
                                    src={ministry.image_path}
                                    alt={ministry.name}
                                    className="w-full h-40 object-cover"
                                />
                            ) : (
                                <div className="w-full h-40" id="hero"></div>
                            )}
                            <div className="p-4 bg-gray-50 flex-1 flex flex-col justify-between">
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">
                                        {ministry.name}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                        {ministry.short_description}
                                    </p>
                                </div>
                                {ministry.leader && (
                                    <p className="text-[11px] text-gray-400 font-medium mt-3 pt-2 border-t border-gray-200/70">
                                        Leader: {ministry.leader.name}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Ministries;
