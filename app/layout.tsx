import { AcrClient } from './acr-client';
import MotionFX from './MotionFX';
import Script from 'next/script';
import './globals.css';
import './reference-system.css';
import './site.css';
import './dynamic.css';
import type { Metadata } from 'next';
import { defaultSocialImage } from '../lib/seo';
import "./site-chrome-fixes.css";

export const metadata: Metadata = { metadataBase: new URL('https://offshoreresourcing.com'), title: { default: 'Offshore Resourcing | Plan offshore roles', template: '%s | Offshore Resourcing' }, description: 'Guides and role-planning help for companies hiring offshore staff in admin, support, finance, and tech.', alternates: { canonical: './' }, openGraph: { title: 'Offshore Resourcing', description: 'Plan the role, access, and first weeks of offshore work before you hire.', url: 'https://offshoreresourcing.com', siteName: 'Offshore Resourcing', type:'website', images: [{ url: defaultSocialImage, width: 1200, height: 630, alt: 'Philippines workforce planning guide' }] }, twitter: { card: 'summary_large_image', title: 'Offshore Resourcing', description: 'Plan the role, access, and first weeks of offshore work before you hire.', images: [{ url: defaultSocialImage, width: 1200, height: 630, alt: 'Philippines workforce planning guide' }] } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body><div className="scroll-progress" aria-hidden="true" /><MotionFX />{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'offshore-resourcing',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_x8zdpjg3x5l2lx"
          data-domain="offshoreresourcing.com"
          strategy="afterInteractive"
        /><PostCoverAssets /></body></html>}

import PostCoverAssets from "./PostCoverAssets";
