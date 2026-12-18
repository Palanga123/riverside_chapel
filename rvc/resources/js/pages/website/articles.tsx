import { Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    FaArrowLeft,
    FaArrowRight,
    FaBookOpen,
    FaClock,
    FaSearch,
    FaUser,
} from 'react-icons/fa';

interface ArticleItem {
    id: number;
    slug: string;
    tag: string;
    title: string;
    author: string;
    date: string;
    readTime: string;
    featured: boolean;
    scripture: string;
    desc: string;
    body: string[];
}

export const articlesData: ArticleItem[] = [
    {
        id: 1,
        slug: 'building-a-strong-prayer-life',
        tag: 'THEOLOGY',
        title: 'Building a Strong Prayer Life',
        author: 'Pastor Thompson',
        date: 'May 2, 2025',
        readTime: '5 min read',
        featured: true,
        scripture: '1 Thessalonians 5:17 — "Pray without ceasing."',
        desc: 'Discover practical biblical principles on how to deepen and sustain a meaningful daily communion with God through all seasons of life.',
        body: [
            'Prayer is far more than a spiritual discipline checked off a daily list; it is the lifeline of our relationship with God. Throughout Scripture, we see men and women of faith turning to the Lord not only in moments of crisis, but in the ordinary rhythms of each day.',
            'A strong prayer life begins with honesty and simplicity. Jesus reminded His disciples in the Sermon on the Mount that our Father knows what we need before we ask. Rather than striving for impressive words, we are invited to come with humble, dependent hearts.',
            "Practically, setting aside a consistent time and quiet place helps anchor our minds. Pairing Scripture reading with prayer—allowing God's Word to shape our praise, confession, thanksgiving, and intercession—keeps our prayers rooted in truth rather than drifting into routine.",
            'Finally, remember that prayer is both personal and corporate. Joining your church family in midweek prayer strengthens your faith and reminds you that you never walk alone.',
        ],
    },
    {
        id: 2,
        slug: 'serving-your-community-with-purpose',
        tag: 'COMMUNITY',
        title: 'Serving Your Community with Purpose',
        author: 'Deacon Martinez',
        date: 'April 24, 2025',
        readTime: '4 min read',
        featured: false,
        scripture: 'Galatians 5:13 — "Through love serve one another."',
        desc: 'How small acts of kindness and dedicated community outreach can transform lives and reflect the selfless love of Jesus Christ.',
        body: [
            "The gospel never leaves us turned inward. When we grasp the depth of Christ's grace toward us, we naturally look outward to the neighbors, coworkers, and families God has placed around us.",
            'Purposeful service does not always require grand programs. Often, the most lasting witness happens through faithful presence: checking in on an elderly neighbor, sharing a meal with a struggling household, or showing patience and integrity at work.',
            "As a local church in Kitwe, our outreach ministries exist to mobilize every believer's gifts. Whether through visiting the sick, mentoring youth, or supporting families in need, every act done in Christ's name carries eternal significance.",
        ],
    },
    {
        id: 3,
        slug: 'understanding-gods-grace',
        tag: 'FAITH',
        title: "Understanding God's Grace",
        author: 'Pastor John Smith',
        date: 'April 16, 2025',
        readTime: '6 min read',
        featured: false,
        scripture: 'Ephesians 2:8 — "For by grace you have been saved through faith."',
        desc: 'A deep dive into the boundless and unmerited grace of God that restores, renews, and equips us for holy and joyful living.',
        body: [
            "Grace is the heartbeat of the Christian faith. It is not merely God's willingness to overlook our failures; it is His active, unearned favor poured out on sinners through the finished work of Jesus Christ on the cross.",
            "Because salvation is entirely by grace, pride has no place in the believer's life—and neither does despair. On our best days we still need Christ, and on our worst days His mercy remains sufficient.",
            'Far from encouraging carelessness, true grace trains us to live godly lives. When we know we are loved and accepted in Christ, obedience shifts from fearful duty to grateful joy.',
        ],
    },
    {
        id: 4,
        slug: 'raising-children-in-faith',
        tag: 'YOUTH',
        title: 'Raising Children in Faith',
        author: 'Elder Michael Brown',
        date: 'April 9, 2025',
        readTime: '5 min read',
        featured: false,
        scripture: 'Deuteronomy 6:6-7 — "You shall teach them diligently to your children."',
        desc: "Practical encouragement and biblical guidance for parents seeking to cultivate a godly foundation in their children's hearts.",
        body: [
            'Discipling children begins long before they can sit through a full sermon. It takes shape in everyday conversations around the dinner table, bedtime prayers, and the way parents model repentance, forgiveness, and trust in God.',
            'Children learn as much from what we love as from what we say. When they see Scripture cherished, the local church prioritized, and neighbors treated with kindness, faith becomes tangible rather than abstract.',
            'The church stands alongside parents in this calling. Through Sunday School and Youth Ministry, our desire is to reinforce the biblical foundation being laid at home.',
        ],
    },
    {
        id: 5,
        slug: 'finding-peace-in-uncertain-times',
        tag: 'DEVOTIONAL',
        title: 'Finding Peace in Uncertain Times',
        author: 'Pastor Sarah Wilson',
        date: 'March 28, 2025',
        readTime: '4 min read',
        featured: false,
        scripture:
            'Philippians 4:6-7 — "The peace of God, which surpasses all understanding, will guard your hearts."',
        desc: 'Anchoring your heart in the unchanging faithfulness of Christ when circumstances feel unpredictable or overwhelming.',
        body: [
            'Uncertainty has a way of exposing where our trust truly rests. Economic pressures, health concerns, and unexpected changes can quickly steal our calm when our security is tied to things that shift.',
            "Biblical peace is not the absence of trouble; it is the presence of Christ in the midst of trouble. Paul wrote about peace that guards the heart while sitting in a prison cell, anchored in the certainty of God's sovereignty.",
            'When anxiety rises, bring every specific concern to God with thanksgiving, recalling His past faithfulness. In doing so, His peace stands watch over both heart and mind.',
        ],
    },
    {
        id: 6,
        slug: 'the-beauty-of-corporate-worship',
        tag: 'THEOLOGY',
        title: 'The Beauty of Corporate Worship',
        author: 'Rev. David Thompson',
        date: 'March 19, 2025',
        readTime: '5 min read',
        featured: false,
        scripture:
            'Colossians 3:16 — "Let the word of Christ dwell in you richly... singing psalms and hymns."',
        desc: "Why gathering together each Sunday to sing, pray, and sit under God's Word shapes us in ways private devotion alone cannot.",
        body: [
            'In a world that prizes individual convenience, gathering weekly with the local church can feel countercultural. Yet Scripture consistently portrays the Christian life as a shared journey.',
            'When we sing truth together, we are not only praising God—we are ministering to the brother or sister standing beside us who may be carrying a heavy burden that morning.',
            'Corporate worship realigns our hearts around the gospel each week, reminding us of who God is, what Christ has done, and the eternal hope we share.',
        ],
    },
];

const categories = ['ALL', 'THEOLOGY', 'COMMUNITY', 'FAITH', 'YOUTH', 'DEVOTIONAL'];

interface ArticlesProps {
    slug?: string;
}

const Articles = ({ slug }: ArticlesProps) => {
    const [activeTag, setActiveTag] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    // Single Article Reader View when /articles/{slug} is visited
    if (slug) {
        const article = articlesData.find((a) => a.slug === slug);

        if (!article) {
            return (
                <div className="w-full bg-white text-gray-800 font-sans py-20">
                    <div className="w-11/12 md:w-3/5 mx-auto text-center border border-gray-200 rounded-xl p-10">
                        <FaBookOpen className="text-3xl text-gray-400 mx-auto mb-3" />
                        <h1 className="text-xl font-bold text-gray-900">Article Not Found</h1>
                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            The article you are looking for may have been moved or removed.
                        </p>
                        <Link
                            href="/articles"
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#24335c] hover:bg-[#1a2544] text-white text-xs font-bold uppercase rounded transition-colors"
                        >
                            <FaArrowLeft className="text-[10px]" />
                            Back to Articles
                        </Link>
                    </div>
                </div>
            );
        }

        const related = articlesData.filter((a) => a.slug !== article.slug).slice(0, 2);

        return (
            <div className="w-full bg-white text-gray-800 font-sans">
                <article className="py-12 md:py-16">
                    <div className="w-11/12 md:w-3/5 max-w-3xl mx-auto">
                        <Link
                            href="/articles"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#24335c] hover:text-[#a81d1d] transition-colors mb-8"
                        >
                            <FaArrowLeft className="text-[10px]" />
                            Back to Articles
                        </Link>

                        <div className="mb-6">
                            <span className="inline-block text-blue-800 text-sm font-bold uppercase mb-3">
                                {article.tag}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                                {article.title}
                            </h1>
                            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500 pb-6 border-b border-gray-200">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-gray-700">
                                    <FaUser className="text-[#a81d1d] text-[11px]" />
                                    {article.author}
                                </span>
                                <span>{article.date}</span>
                                <span className="inline-flex items-center gap-1.5">
                                    <FaClock className="text-gray-400 text-[11px]" />
                                    {article.readTime}
                                </span>
                            </div>
                        </div>

                        {article.scripture && (
                            <blockquote className="my-6 border-l-4 border-[#a81d1d] bg-gray-50 px-5 py-4 text-sm italic text-gray-700 rounded-r">
                                {article.scripture}
                            </blockquote>
                        )}

                        <div className="space-y-5 text-sm md:text-base text-gray-700 leading-relaxed">
                            {article.body.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Related Articles */}
                        <div className="mt-14 pt-10 border-t border-gray-200">
                            <h2 className="text-lg font-bold text-gray-900 mb-5">More Articles</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {related.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/articles/${item.slug}`}
                                        className="border border-gray-200 rounded-lg p-5 hover:border-[#24335c] transition-colors flex flex-col justify-between"
                                    >
                                        <div>
                                            <span className="inline-block text-blue-800 text-sm font-bold uppercase mb-2">
                                                {item.tag}
                                            </span>
                                            <h3 className="font-bold text-gray-900 text-sm mb-1">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-gray-400">
                                                By {item.author} • {item.readTime}
                                            </p>
                                        </div>
                                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#a81d1d] uppercase">
                                            Read Article <FaArrowRight className="text-[10px]" />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        );
    }

    // Listing View (/articles)
    const featured = articlesData.find((a) => a.featured) || articlesData[0];

    const filteredArticles = articlesData.filter((art) => {
        const matchesTag = activeTag === 'ALL' || art.tag === activeTag;
        const q = searchQuery.trim().toLowerCase();
        const matchesQuery =
            !q ||
            art.title.toLowerCase().includes(q) ||
            art.desc.toLowerCase().includes(q) ||
            art.author.toLowerCase().includes(q);
        return matchesTag && matchesQuery;
    });

    return (
        <div className="w-full bg-white text-gray-800 font-sans">
            {/* Page Header & Featured Article */}
            <section className="pt-12 pb-16 bg-white">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="mb-10 pb-6 border-b border-gray-100">
                        <span className="inline-block text-[#a81d1d] text-sm font-bold uppercase mb-2">
                            Biblical Insights
                        </span>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                            Articles &amp; Resources
                        </h1>
                        <p className="mt-2 text-sm text-gray-500 max-w-2xl">
                            Read devotionals, theology notes, and practical encouragement written by
                            the leadership team of Riverside Chapel.
                        </p>
                    </div>

                    {/* Featured Article Card */}
                    {featured && (
                        <div className="border border-gray-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
                            <div className="md:col-span-4 bg-[#24335c] text-white p-8 flex flex-col justify-between">
                                <div>
                                    <span className="inline-block text-red-300 text-sm font-bold uppercase mb-4">
                                        Featured • {featured.tag}
                                    </span>
                                    <p className="text-sm italic text-gray-200 leading-relaxed">
                                        {featured.scripture}
                                    </p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-300 space-y-1">
                                    <p className="font-semibold text-white">{featured.author}</p>
                                    <p>
                                        {featured.date} • {featured.readTime}
                                    </p>
                                </div>
                            </div>

                            <div className="md:col-span-8 p-8 flex flex-col justify-between bg-white">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                                        {featured.title}
                                    </h2>
                                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                        {featured.desc}
                                    </p>
                                </div>
                                <div>
                                    <Link
                                        href={`/articles/${featured.slug}`}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#a81d1d] hover:bg-[#8f1919] text-white text-xs font-bold uppercase rounded transition-colors"
                                    >
                                        Read Full Article
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Search, Filter & Articles Grid */}
            <section className="py-16 bg-gray-50/70 border-t border-gray-100">
                <div className="w-11/12 md:w-4/5 mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
                        {/* Category filter pills */}
                        <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => {
                                const active = activeTag === cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setActiveTag(cat)}
                                        className={`px-3.5 py-2 text-xs font-semibold uppercase rounded transition-colors border ${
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

                        {/* Search box */}
                        <div className="relative w-full lg:w-72">
                            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search articles or authors..."
                                className="w-full bg-white border border-gray-200 rounded pl-9 pr-3.5 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#24335c]"
                            />
                        </div>
                    </div>

                    {filteredArticles.length === 0 ? (
                        <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
                            <FaBookOpen className="text-2xl text-gray-400 mx-auto mb-3" />
                            <p className="text-sm font-semibold text-gray-800">
                                No articles match your search.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setActiveTag('ALL');
                                    setSearchQuery('');
                                }}
                                className="mt-4 px-5 py-2 border border-[#24335c] text-[#24335c] hover:bg-[#24335c] hover:text-white text-xs font-bold uppercase rounded transition-colors"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredArticles.map((art) => (
                                <article
                                    key={art.id}
                                    className="bg-white border border-gray-200 rounded-lg p-6 group flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="inline-block text-blue-800 text-sm font-bold uppercase mb-2">
                                            {art.tag}
                                        </span>
                                        <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-red-700 transition-colors">
                                            <Link href={`/articles/${art.slug}`}>{art.title}</Link>
                                        </h3>
                                        <p className="text-gray-400 text-xs mb-3 font-medium">
                                            By {art.author} • {art.date} • {art.readTime}
                                        </p>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                            {art.desc}
                                        </p>
                                    </div>
                                    <Link
                                        href={`/articles/${art.slug}`}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#a81d1d] hover:text-[#8f1919] uppercase"
                                    >
                                        Read More <FaArrowRight className="text-[10px]" />
                                    </Link>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Articles;
