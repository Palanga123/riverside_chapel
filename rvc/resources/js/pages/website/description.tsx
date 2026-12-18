import { Link } from '@inertiajs/react';
import sanctuaryPhoto from '@/assets/pexels-nikko-tan-12261-133699.jpg';
import type { MinistryItem } from '@/types';

interface MinistryDescProps {
    ministry?: MinistryItem;
}

const MinistryDesc = ({ ministry }: MinistryDescProps) => {
    const title = ministry?.name ?? "Children's Ministry";
    const motto =
        ministry?.motto ??
        "Imiti ikula empanga. A Bemba proverb that translates to: Today's trees are tomorrow's forest.";
    const banner = ministry?.image_path || sanctuaryPhoto;
    const body = ministry?.description || ministry?.short_description;

    return (
        <div className="w-11/12 md:w-4/5 mx-auto my-12">
            <div className="mb-4">
                <Link
                    href="/ministries"
                    className="text-xs font-semibold text-[#24335c] hover:underline"
                >
                    &larr; Back to Ministries
                </Link>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">{title}</h1>
            {motto && <p className="text-sm text-gray-600 italic mt-1 mb-5">{motto}</p>}

            <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-6">
                {ministry?.leader && (
                    <span className="bg-gray-100 px-3 py-1.5 rounded font-medium">
                        Leader: <strong className="text-gray-900">{ministry.leader.name}</strong>
                    </span>
                )}
                {ministry?.meeting_schedule && (
                    <span className="bg-gray-100 px-3 py-1.5 rounded font-medium">
                        Schedule: <strong className="text-gray-900">{ministry.meeting_schedule}</strong>
                    </span>
                )}
                {ministry?.location && (
                    <span className="bg-gray-100 px-3 py-1.5 rounded font-medium">
                        Location: <strong className="text-gray-900">{ministry.location}</strong>
                    </span>
                )}
            </div>

            <div
                className="w-full h-[300px] rounded-lg overflow-hidden border border-gray-200 mb-8"
                style={{
                    backgroundImage: `url(${banner})`,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                }}
            />

            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line mb-10">
                {body || 'Detailed information about this ministry is coming soon.'}
            </div>
        </div>
    );
};

export default MinistryDesc;
