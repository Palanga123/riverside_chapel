import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ExternalLink,
    Phone,
    ShieldCheck,
    UserCheck,
    Users,
} from 'lucide-react';
import { dashboard } from '@/routes';
import type { MinistryItem } from '@/types';

interface DashboardStats {
    ministries: number;
    activeMinistries: number;
    leaders: number;
    leadershipTeam: number;
    contacts: number;
    activeContacts: number;
    users: number;
}

interface DashboardProps {
    stats?: DashboardStats;
    recentMinistries?: MinistryItem[];
}

export default function Dashboard({
    stats = {
        ministries: 0,
        activeMinistries: 0,
        leaders: 0,
        leadershipTeam: 0,
        contacts: 0,
        activeContacts: 0,
        users: 0,
    },
    recentMinistries = [],
}: DashboardProps) {
    const { auth } = usePage().props;

    const cards = [
        {
            label: 'Ministries',
            value: stats.ministries,
            sub: `${stats.activeMinistries} active on website`,
            href: '/dashboard/ministries',
            icon: Users,
        },
        {
            label: 'Leaders',
            value: stats.leaders,
            sub: `${stats.leadershipTeam} on leadership team`,
            href: '/dashboard/leaders',
            icon: UserCheck,
        },
        {
            label: 'Contact Details',
            value: stats.contacts,
            sub: `${stats.activeContacts} active links & numbers`,
            href: '/dashboard/contacts',
            icon: Phone,
        },
        {
            label: 'Admin Accounts',
            value: stats.users,
            sub: 'Verified portal users',
            href: '/settings/profile',
            icon: ShieldCheck,
        },
    ];

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                {/* Welcome Header */}
                <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase text-[#a81d1d]">
                            Riverside Chapel Admin
                        </p>
                        <h1 className="mt-1 text-2xl font-extrabold text-foreground">
                            Welcome back, {auth.user.name}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage church ministries, leadership profiles, and public contact
                            details from one place.
                        </p>
                    </div>
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded bg-[#24335c] px-4 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#1a2544]"
                    >
                        View Live Website
                        <ExternalLink className="size-3.5" />
                    </a>
                </div>

                {/* Stat Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Link
                                key={card.label}
                                href={card.href}
                                className="group flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-[#24335c]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold uppercase text-muted-foreground">
                                        {card.label}
                                    </span>
                                    <div className="flex size-9 items-center justify-center rounded-md bg-[#24335c]/10 text-[#24335c] dark:bg-[#24335c]/30 dark:text-blue-200">
                                        <Icon className="size-4" />
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <p className="text-3xl font-extrabold text-foreground">
                                        {card.value}
                                    </p>
                                    <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                                        <span>{card.sub}</span>
                                        <ArrowRight className="size-3.5 text-[#a81d1d] transition-transform group-hover:translate-x-0.5" />
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Quick Management Grid */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Ministries Overview Table */}
                    <div className="rounded-lg border border-border bg-card lg:col-span-2">
                        <div className="flex items-center justify-between border-b border-border px-6 py-4">
                            <div>
                                <h2 className="text-base font-bold text-foreground">
                                    Ministries &amp; Leaders
                                </h2>
                                <p className="text-xs text-muted-foreground">
                                    Active church ministries currently displayed on the site
                                </p>
                            </div>
                            <Link
                                href="/dashboard/ministries"
                                className="text-xs font-bold uppercase text-[#a81d1d] hover:underline"
                            >
                                Manage All
                            </Link>
                        </div>

                        {recentMinistries.length === 0 ? (
                            <div className="p-8 text-center text-sm text-muted-foreground">
                                No ministries found yet. Run your seeders or add one in{' '}
                                <Link
                                    href="/dashboard/ministries"
                                    className="font-semibold text-[#24335c] underline"
                                >
                                    Ministries
                                </Link>
                                .
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                                        <tr>
                                            <th className="px-6 py-3 font-semibold">Ministry</th>
                                            <th className="px-6 py-3 font-semibold">Leader</th>
                                            <th className="px-6 py-3 font-semibold">Landing</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {recentMinistries.map((m) => (
                                            <tr key={m.id} className="hover:bg-muted/20">
                                                <td className="px-6 py-3.5 font-semibold text-foreground">
                                                    {m.name}
                                                </td>
                                                <td className="px-6 py-3.5 text-muted-foreground">
                                                    {m.leader?.name ?? 'Unassigned'}
                                                </td>
                                                <td className="px-6 py-3.5 text-xs font-semibold">
                                                    {m.show_on_landing ? (
                                                        <span className="text-green-700 dark:text-green-400">
                                                            Visible
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">
                                                            Hidden
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
                        <div>
                            <h2 className="text-base font-bold text-foreground">Quick Actions</h2>
                            <p className="text-xs text-muted-foreground">
                                Jump straight into updating church content
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <Link
                                href="/dashboard/contacts"
                                className="flex items-center justify-between rounded-md border border-border p-3.5 text-sm font-semibold text-foreground transition-colors hover:border-[#24335c]"
                            >
                                <span>Update Phone, Email &amp; Map Links</span>
                                <ArrowRight className="size-4 text-[#a81d1d]" />
                            </Link>
                            <Link
                                href="/dashboard/ministries"
                                className="flex items-center justify-between rounded-md border border-border p-3.5 text-sm font-semibold text-foreground transition-colors hover:border-[#24335c]"
                            >
                                <span>Add or Edit a Ministry</span>
                                <ArrowRight className="size-4 text-[#a81d1d]" />
                            </Link>
                            <Link
                                href="/dashboard/leaders"
                                className="flex items-center justify-between rounded-md border border-border p-3.5 text-sm font-semibold text-foreground transition-colors hover:border-[#24335c]"
                            >
                                <span>Manage Leadership Profiles</span>
                                <ArrowRight className="size-4 text-[#a81d1d]" />
                            </Link>
                            <Link
                                href="/settings/profile"
                                className="flex items-center justify-between rounded-md border border-border p-3.5 text-sm font-semibold text-foreground transition-colors hover:border-[#24335c]"
                            >
                                <span>Account &amp; Security Settings</span>
                                <ArrowRight className="size-4 text-[#a81d1d]" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
