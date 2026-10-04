import '../components/main.css';

const Ministries = () => {

    const ministries = [
        { id: 1, name: 'Mens Ministry',          desc: 'A few words' },
        { id: 2, name: 'Womens Ministry',         desc: 'A few words' },
        { id: 3, name: 'Childrens Ministry',      desc: 'A few words' },
        { id: 4, name: "Young People's Ministry", desc: 'A few words' },
        { id: 5, name: 'Music Ministry',          desc: 'A few words' },
        { id: 6, name: 'Media Ministry',          desc: 'A few words' },
    ];

    return (
        <>
            {/* Hero banner */}
            <div className="h-64 w-full" id="hero">
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>
                    <h1 className="text-4xl md:text-5xl uppercase font-extrabold text-white tracking-wide">Ministries</h1>
                </div>
            </div>

            {/* Content */}
            <div className="w-11/12 md:w-4/5 mx-auto my-16">
                <div className="mb-10">
                    <h2 className="text-xl font-bold text-red-700 mb-2">Ministries</h2>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        As a church, we have ministries that operate for the growth of individuals. We believe have
                        these ministries for the growth of individuals. We create space for discipleship and make
                        memories together.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                    {ministries.map((ministry) => (
                        <div key={ministry.id} className="rounded overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            {/* Church image placeholder */}
                            <div className="w-full h-40" id="hero"></div>
                            <div className="p-3 bg-gray-50">
                                <p className="font-semibold text-gray-800 text-sm">{ministry.name}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{ministry.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Ministries;