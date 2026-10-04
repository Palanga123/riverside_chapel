import '../components/main.css';

const About = () => {

    const tabs = [
        { id: 'mission', label: 'Our Mission' },
        { id: 'beliefs', label: 'Our Beliefs' },
        { id: 'story', label: 'Our Story' },
    ];

    return (
        <>
            {/* Hero banner */}
            <div className="h-64 w-full" id="hero">
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>
                    <h1 className="text-4xl md:text-5xl uppercase font-extrabold text-white tracking-wide">About Us</h1>
                </div>
            </div>

            {/* Tab nav */}
            <div className="w-11/12 md:w-4/5 mx-auto mt-12 mb-2">
                <div className="flex items-center gap-8 border-b border-gray-200 pb-0">
                    {tabs.map((tab, i) => (
                        <button
                            key={tab.id}
                            className={`pb-3 text-sm font-semibold transition-colors ${i === 0 ? 'text-red-700 border-b-2 border-red-700' : 'text-gray-500 hover:text-gray-800'}`}>
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content area */}
            <div className="w-11/12 md:w-4/5 mx-auto py-12 mb-32">
                <p className="text-gray-700 text-base leading-relaxed text-center max-w-3xl mx-auto">
                    This is our Mission Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita minus ipsam
                    repellendus! Fugiat inventore ex, tempora reiciendis soluta tempore, totam dignissimos facere id
                    numquam alias repellat ipsa minima nostrum veniam odit! Nemo, inventore ex velit illum atque
                    accusamus ducimus reiciendis ipsum itaque quidem ea incidunt enim nobis omnis beatae perspiciatis
                    hic adipisci porro numquam quae magnam? Nisi non et possimus ipsa labore voluptas nostrum ratione!
                    Aliquid, fugit esse, voluptatibus numquam saepe deserunt ex assumenda ipsum enim, quis amet
                    perspiciatis laudantium dolor illo molestias sint dignissimos suscipit exercitationem rerum? Unde
                    aut fugiat, ut explicabo molestias sed alias aliquid similique iusto voluptatem.
                </p>
            </div>
        </>
    );
};

export default About;