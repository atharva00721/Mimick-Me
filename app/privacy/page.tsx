import type { Metadata } from 'next'
import { HeroHeader } from '@/components/header'
import Footer from '@/components/footer-5'

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'How Mimick.me collects, uses, shares and deletes your data.',
    alternates: { canonical: '/privacy' },
}

const CONTACT_EMAIL = 'atharvaraj@gmail.com'
const LAST_UPDATED = 'December 30, 2026'

const sections: { title: string; body?: string; items?: string[] }[] = [
    {
        title: 'Who this covers',
        body: 'This policy applies to Mimick.me: our website, dashboard, published portfolios and embeddable chat agent. It covers both account holders and visitors who view a portfolio or chat with an agent.',
    },
    {
        title: 'What we collect',
        items: [
            'Account details: name, email, profile image, hashed password, plan and credits.',
            'Content you provide: portfolio content, onboarding answers, uploaded files and knowledge sources, and agent settings.',
            'Visitor data: chat messages, and any details shared in a chat or form, such as name, email, phone, company, website, budget, project details and preferred meeting time.',
            'Usage data: page views, chat events, referrer, browser user agent, IP address and session identifiers.',
            'Billing data: customer and subscription identifiers. Card details are handled by our payment provider.',
            'Connected services: access tokens and account details for services you choose to connect.',
        ],
    },
    {
        title: 'How we use it',
        items: [
            'To provide, secure and improve the service.',
            'To generate portfolios and agent replies using AI models.',
            'To capture and score leads and notify the portfolio owner.',
            'If the portfolio owner enables lead enrichment, to look up public information about a lead.',
            'To process payments and provide support.',
        ],
    },
    {
        title: 'Who we share it with',
        body: 'We do not sell personal data. Visitor conversations and lead details are visible to the owner of the portfolio you contacted. We share data with service providers only as needed to run the service, including providers of hosting and analytics, databases, file storage, AI model processing, web search, email delivery, background jobs and payments. We may also disclose data when the law requires it.',
    },
    {
        title: 'Google user data',
        body: 'If you connect Google Calendar, we access your account email and calendar events to check availability and manage bookings. Our use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.',
    },
    {
        title: 'Pinterest API integration',
        body: 'Mimick.me intends to use the Pinterest API for account analytics and content management on social media accounts managed with the application, including the Calypso Post account. These features are not yet part of the hosted website or dashboard. Today the integration consists of an authorization tool that the operator runs on their own computer to obtain Pinterest access.',
        items: [
            'Permissions requested: read access to account information, and read and write access to boards and Pins.',
            'Intended use: viewing account, board and Pin performance, and creating, organizing and updating boards and Pins.',
            'OAuth credentials: the app secret is kept in a local configuration file. The authorization tool sends it only to Pinterest, and displays the resulting access and refresh tokens on the operator\u2019s computer. They are not sent to browsers or saved in the Mimick.me database.',
            'Retention: the Mimick.me database does not currently store Pinterest data or tokens. Credentials kept locally by the operator remain until the operator deletes them or they expire or are revoked.',
            'Third parties: the authorization tool exchanges data only with Pinterest. If the operator asks an AI assistant to summarize analytics for their own account, that data is processed by the assistant\u2019s AI model provider. Pinterest data is not sold or used for advertising, and the hosted service does not send it to AI model providers.',
            'Deletion: you can revoke access in your Pinterest account settings, and email us to have any Pinterest data or credentials we hold deleted.',
        ],
    },
    {
        title: 'Other connected services',
        body: 'If you connect Google Calendar or Calendly, we store the access tokens encrypted on our servers and use them only to provide scheduling features. You can disconnect either service from your dashboard.',
    },
    {
        title: 'Cookies',
        body: 'We use cookies and similar storage to keep you signed in, remember preferences and understand how the service is used.',
    },
    {
        title: 'Retention and deletion',
        body: 'We keep data while your account is active or as needed to provide the service and meet legal obligations. You can delete a portfolio from dashboard settings. To delete your whole account, or any uploaded files or other records that remain, email us. Visitors can ask us, or the portfolio owner, to delete their data.',
    },
    {
        title: 'Your rights',
        body: 'Depending on where you live, you may have the right to access, correct, export, delete or restrict the use of your personal data. Contact us to make a request.',
    },
    {
        title: 'Changes',
        body: 'We will post any changes on this page and update the date above.',
    },
]

export default function PrivacyPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <HeroHeader />
            <main className="mx-auto w-full max-w-2xl px-6 pt-40 pb-20">
                <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground">Privacy Policy</h1>
                <p className="mt-3 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
                {sections.map((section) => (
                    <section key={section.title} className="mt-10">
                        <h2 className="font-serif text-xl font-medium text-foreground">{section.title}</h2>
                        {section.body && <p className="mt-3 leading-relaxed text-foreground/80">{section.body}</p>}
                        {section.items && (
                            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))}
                <section className="mt-10">
                    <h2 className="font-serif text-xl font-medium text-foreground">Contact</h2>
                    <p className="mt-3 leading-relaxed text-foreground/80">
                        Questions or requests:{' '}
                        <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    </p>
                </section>
            </main>
            <Footer />
        </div>
    )
}
