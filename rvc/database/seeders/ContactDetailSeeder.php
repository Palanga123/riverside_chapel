<?php

namespace Database\Seeders;

use App\Models\ContactDetail;
use Illuminate\Database\Seeder;

class ContactDetailSeeder extends Seeder
{
    /**
     * Seed initial church contact numbers, emails, addresses, and links.
     */
    public function run(): void
    {
        $records = [
            // Phone Numbers
            [
                'type' => ContactDetail::TYPE_PHONE,
                'platform' => 'phone',
                'label' => 'Church Office',
                'value' => '+260 763 959 660',
                'url' => 'tel:+260763959660',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'type' => ContactDetail::TYPE_PHONE,
                'platform' => 'phone',
                'label' => 'Pastoral Care & Inquiries',
                'value' => '+260 974 323 234',
                'url' => 'tel:+260974323234',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],

            // Emails
            [
                'type' => ContactDetail::TYPE_EMAIL,
                'platform' => 'email',
                'label' => 'General Inquiries',
                'value' => 'riversidechapel@gmail.com',
                'url' => 'mailto:riversidechapel@gmail.com',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'type' => ContactDetail::TYPE_EMAIL,
                'platform' => 'email',
                'label' => 'Pastoral Care & Prayer',
                'value' => 'pastor@riversidechapel.org',
                'url' => 'mailto:pastor@riversidechapel.org',
                'show_on_landing' => false,
                'is_active' => true,
                'sort_order' => 2,
            ],

            // Physical Address
            [
                'type' => ContactDetail::TYPE_ADDRESS,
                'platform' => 'location',
                'label' => 'Main Sanctuary',
                'value' => 'Kaminda Drive, Riverside, Kitwe, Zambia',
                'url' => 'https://www.google.com/maps/dir/?api=1&destination=Kaminda+Drive+Riverside+Kitwe+Zambia',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],

            // Social Media Links
            [
                'type' => ContactDetail::TYPE_SOCIAL,
                'platform' => 'facebook',
                'label' => 'Facebook',
                'value' => 'https://web.facebook.com/RiversideChapelKitwe',
                'url' => 'https://web.facebook.com/RiversideChapelKitwe',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'type' => ContactDetail::TYPE_SOCIAL,
                'platform' => 'instagram',
                'label' => 'Instagram',
                'value' => 'https://www.instagram.com/riversidechapel2025/',
                'url' => 'https://www.instagram.com/riversidechapel2025/',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'type' => ContactDetail::TYPE_SOCIAL,
                'platform' => 'youtube',
                'label' => 'YouTube',
                'value' => 'https://www.youtube.com/@riversidechapel9709',
                'url' => 'https://www.youtube.com/@riversidechapel9709',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 3,
            ],

            // Map & Directions Links
            [
                'type' => ContactDetail::TYPE_LINK,
                'platform' => 'google_maps_directions',
                'label' => 'Google Maps Directions',
                'value' => 'https://www.google.com/maps/dir/?api=1&destination=Riverside+Chapel+Kitwe+Zambia',
                'url' => 'https://www.google.com/maps/dir/?api=1&destination=Riverside+Chapel+Kitwe+Zambia',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'type' => ContactDetail::TYPE_LINK,
                'platform' => 'google_maps_embed',
                'label' => 'Google Maps Embed',
                'value' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4802.750927880189!2d28.23527467592093!3d-12.789142487509514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x196ce64779005fa9%3A0x6af3c34b3a1fc30b!2sRiverside%20Chapel!5e1!3m2!1sen!2szm!4v1797632433129!5m2!1sen!2szm',
                'url' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4802.750927880189!2d28.23527467592093!3d-12.789142487509514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x196ce64779005fa9%3A0x6af3c34b3a1fc30b!2sRiverside%20Chapel!5e1!3m2!1sen!2szm!4v1797632433129!5m2!1sen!2szm',
                'show_on_landing' => false,
                'is_active' => true,
                'sort_order' => 2,
            ],

            // WhatsApp
            [
                'type' => ContactDetail::TYPE_WHATSAPP,
                'platform' => 'whatsapp',
                'label' => 'WhatsApp',
                'value' => '+260974323234',
                'url' => 'https://wa.me/260974323234?text=Hello%20Riverside%20Chapel%2C%20I%20would%20like%20to%20get%20in%20touch.',
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
        ];

        foreach ($records as $record) {
            ContactDetail::query()->updateOrCreate(
                [
                    'type' => $record['type'],
                    'label' => $record['label'],
                ],
                $record
            );
        }
    }
}
