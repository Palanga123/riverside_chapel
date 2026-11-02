import type { ReactNode } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Whatsapp from '@/components/whatsapp';

export default function WebsiteLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />
            <Whatsapp />
        </>
    );
}
