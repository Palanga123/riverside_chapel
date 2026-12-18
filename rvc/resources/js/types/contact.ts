export type ContactDetailType =
    | 'phone'
    | 'email'
    | 'social'
    | 'link'
    | 'address'
    | 'whatsapp';

export interface ContactDetailItem {
    id: number;
    type: ContactDetailType;
    platform: string | null;
    label: string;
    value: string;
    url: string | null;
    show_on_landing: boolean;
    sort_order: number;
}

export interface ContactDetailsGroup {
    phones: ContactDetailItem[];
    emails: ContactDetailItem[];
    socials: ContactDetailItem[];
    links: ContactDetailItem[];
    addresses: ContactDetailItem[];
    whatsapp: ContactDetailItem | null;
}
