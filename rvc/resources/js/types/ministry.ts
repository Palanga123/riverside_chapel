export interface LeaderItem {
    id: number;
    name: string;
    role: string | null;
    bio?: string | null;
    email: string | null;
    phone: string | null;
    photo_path: string | null;
    sort_order?: number;
}

export interface MinistryItem {
    id: number;
    name: string;
    slug: string;
    icon: string | null;
    motto: string | null;
    short_description: string;
    description: string | null;
    image_path: string | null;
    meeting_schedule: string | null;
    location: string | null;
    show_on_landing: boolean;
    sort_order: number;
    leader: LeaderItem | null;
}
