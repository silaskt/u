import Link from "next/link";

const sections = [
  {
    title: "Information you submit",
    body: "When you use the contact form, the site collects your name, email address, preferred contact method and its details (if supplied), subject, and message.",
  },
  {
    title: "How it is used",
    body: "Your submission is forwarded by email so Silas can respond. A copy may also be stored in the site's contact inbox to manage inquiries. The form does not request or store your IP address or location.",
  },
  {
    title: "Retention and requests",
    body: "Contact messages are retained only as needed to respond and maintain inquiry records. To request access to or deletion of a message, email 9shila@gmail.com.",
  },
  {
    title: "Third-party services",
    body: "Email delivery and contact record storage are provided by the services configured for this website. Those providers process information as needed to deliver and store your message.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.14em] text-white/40 transition-colors hover:text-cyan-200"
        >
          ← Back to portfolio
        </Link>
        <p className="mt-12 text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
          Privacy
        </p>
        <h1 className="mt-4 text-5xl font-medium tracking-[-0.06em] sm:text-6xl">
          Your message, <span className="text-white/40">your information.</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white/45">
          This notice explains how information submitted through this portfolio
          is handled.
        </p>

        <div className="mt-12 border-t border-white/[0.08]">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-b border-white/[0.08] py-7"
            >
              <h2 className="text-lg font-medium text-white/85">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/45">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
