import s from "@/components/story/story.module.css";
import b from "@/components/story/brief.module.css";
import { getSiteSettings } from "@/lib/settings";

export const metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy",
  description: "How Giantzfly collects, uses and protects your information.",
};

const regionalLaws = [
  ["India", "Digital Personal Data Protection Act, 2023"],
  ["European Economic Area and United Kingdom", "GDPR and UK GDPR"],
  ["United Arab Emirates", "Federal Decree-Law No. 45 of 2021 on Personal Data Protection"],
  ["Saudi Arabia", "Personal Data Protection Law"],
  ["Oman", "Personal Data Protection Law (Royal Decree 6/2022)"],
  ["Singapore", "Personal Data Protection Act 2012"],
  ["Sri Lanka", "Personal Data Protection Act, No. 9 of 2022"],
  ["Nepal", "Privacy Act, 2018"],
  ["Bangladesh and other countries", "the data protection laws that apply to you"],
];

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  return (
    <main className={`${s.page} ${b.wrap}`}>
      <section className={s.chapter}>
        <div className={b.shell}>
          <div className={b.head}>
            <span className={b.kicker}>Legal</span>
            <h1 className={b.heading}>Privacy Policy</h1>
          </div>

          <p className={b.lede}>
            Giantzfly collects the information you submit through our
            enquiry, quotation and trade-update forms, including your name,
            company, contact details, and product requirements, solely to
            respond to your business enquiry and provide the services you
            request.
          </p>
          <p className={b.lede}>
            We do not sell your information. We share it only with partners
            needed to fulfil an export order (such as logistics, customs and
            compliance partners) and with service providers that run this
            website: hosting, content management, email delivery and, if you
            accept it, analytics. If you contact us on WhatsApp, WhatsApp&apos;s
            own privacy terms also apply.
          </p>

          <h2 className={`${b.cardTitle} mt-8!`}>Cookies and analytics</h2>
          <p className={b.lede}>
            Your browser stores your quote list and your cookie choice so the
            site works as you expect. With your consent, we also use Google
            Analytics to measure visits, pages viewed, approximate location,
            device type and clicks on enquiry, WhatsApp, email, phone and spec
            sheet actions. Google Analytics sets cookies that can last up to two
            years. Google Analytics is not loaded unless you accept, and we do
            not use it for advertising. You can change your choice at any time
            using &quot;Cookie settings&quot; at the bottom of any page.
          </p>

          <h2 className={`${b.cardTitle} mt-8!`}>Why we use it and for how long</h2>
          <p className={b.lede}>
            We use enquiry details to answer you and to prepare and perform
            orders, and analytics only on the basis of your consent. We keep
            enquiry and order records for as long as needed for that business
            relationship and for legal, tax and export record requirements.
          </p>

          <h2 className={`${b.cardTitle} mt-8!`}>International transfers</h2>
          <p className={b.lede}>
            We are based in India, and our service providers may process
            information in India and other countries.
          </p>

          <h2 className={`${b.cardTitle} mt-8!`}>Your rights</h2>
          <p className={b.lede}>
            Wherever you are, you may ask to see, correct or delete your
            information, object to or limit its use, or withdraw consent. Write
            to us at <a href={settings.emailHref}>{settings.contactEmail}</a>.
            You may also complain to the data protection authority in your
            country, where one exists. The law where you are may give you
            further rights, including:
          </p>
          <ul className={b.commitments}>
            {regionalLaws.map(([region, law]) => (
              <li key={region}>
                <strong>{region}:</strong> {law}
              </li>
            ))}
          </ul>

          <p className={b.lede}>
            This policy may be updated periodically. The current version is
            always published on this page.
          </p>
        </div>
      </section>
    </main>
  );
}
