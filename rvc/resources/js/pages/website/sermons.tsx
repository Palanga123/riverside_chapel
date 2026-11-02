import '@/components/main.css';

const Sermons = () => {
    return (
        <>
            {/* Hero banner */}
            <div className="h-64 w-full" id="hero">
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>
                    <h1 className="text-4xl md:text-5xl uppercase font-extrabold text-white tracking-wide">Sermons</h1>
                </div>
            </div>

            <div className="w-11/12 md:w-4/5 mx-auto my-16">
                <h2 className="text-xl font-bold text-red-700 mb-6">Sermons</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                    Sermon content coming soon. Stay tuned for our latest messages and teachings.
                </p>
            </div>
        </>
    );
};

export default Sermons;
