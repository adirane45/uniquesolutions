import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Camera,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Globe,
  Laptop,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ContactForm } from "@/components/ContactForm";
import { Navbar } from "@/components/Navbar";
import {
  INTERNSHIP_TRACKS,
  NAV_LINKS,
  SERVICES,
  SITE,
  TRUST_HIGHLIGHTS,
  WORKING_PRINCIPLES,
  type ServiceItem,
} from "@/data/site";

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const iconClass = "h-5 w-5 text-navy";
  switch (name) {
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case "network":
      return <Network className={iconClass} aria-hidden="true" />;
    case "cctv":
      return <Camera className={iconClass} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-navy">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                IT &amp; Hardware Services Partner
              </p>
              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Reliable IT, Software &amp; Hardware Solutions for Businesses
                and Individuals.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Unique Solutions delivers end-to-end technology services—from
                custom software development and data analysis to network setup,
                CCTV security, computer sales and repair, and practical IT
                consultancy.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Trust Strip */}
            <div className="mt-14 grid grid-cols-1 gap-3 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Services
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Practical software, data, networking, security, and hardware
                services designed for everyday reliability.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-blue-100 bg-blue-50">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Internships & Training Section */}
        <section
          id="internships"
          className="border-b border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-navy">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  Internships &amp; Training
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Practical Internships at Unique Solutions
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                  We offer hands-on internship opportunities for students and
                  early-career learners looking to build real technical skills
                  across software, data, and IT infrastructure.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {INTERNSHIP_TRACKS.map((track) => (
                    <div
                      key={track.title}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-5"
                    >
                      <h3 className="text-sm font-semibold text-slate-900">
                        {track.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {track.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
                  <h3 className="text-lg font-semibold text-slate-900">
                    How to Apply
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Send your resume along with the area you are interested in
                    (Software Development, Data Analysis, Networking, or IT
                    Support) and your preferred availability.
                  </p>

                  <div className="mt-5 rounded-md border border-slate-200 bg-white p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      HR &amp; Internship Applications
                    </p>
                    <a
                      href={`mailto:${SITE.hrEmail}?subject=Internship%20Application%20-%20Unique%20Solutions`}
                      className="mt-1 inline-flex items-center gap-2 break-all text-sm font-semibold text-navy hover:text-brand"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {SITE.hrEmail}
                    </a>
                  </div>

                  <a
                    href={`mailto:${SITE.hrEmail}?subject=Internship%20Application%20-%20Unique%20Solutions`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Apply via Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  About Unique Solutions
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Unique Solutions is an Indian IT and hardware services company
                  built to simplify technology for businesses and individuals.
                  Instead of coordinating multiple vendors, our clients work
                  with one dependable team that understands software, data,
                  networking, security, and physical systems together.
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">
                  How We Work
                </h3>
                <ul className="mt-4 space-y-4">
                  {WORKING_PRINCIPLES.map((principle) => (
                    <li
                      key={principle.title}
                      className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {principle.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {principle.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Contact Us
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Reach out for technical support, project quotes, hardware
                requirements, or internship applications.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Direct Contact Info */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                  <h3 className="text-base font-semibold text-slate-900">
                    Direct Contact Information
                  </h3>

                  <dl className="mt-5 space-y-5 text-sm">
                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">
                          Technical Support &amp; Inquiries
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${SITE.supportEmail}`}
                            className="break-all text-brand hover:underline"
                          >
                            {SITE.supportEmail}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Briefcase
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">
                          Internships &amp; Careers
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${SITE.hrEmail}`}
                            className="break-all text-brand hover:underline"
                          >
                            {SITE.hrEmail}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Globe
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">Website</dt>
                        <dd className="mt-0.5 text-slate-600">{SITE.domain}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">Phone</dt>
                        <dd className="mt-0.5 text-slate-600">
                          {SITE.phonePlaceholder}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">Office</dt>
                        <dd className="mt-0.5 text-slate-600">
                          {SITE.addressPlaceholder}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-slate-900">
                          Business Hours
                        </dt>
                        <dd className="mt-0.5 text-slate-600">
                          {SITE.businessHours}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 text-slate-900"
              >
                <BrandMark className="h-7 w-7 shrink-0" />
                <span className="text-base font-semibold">{SITE.name}</span>
              </a>
              <p className="mt-3 max-w-xs text-sm text-slate-600">
                Reliable IT, software, data, networking, security, and hardware
                services for businesses and individuals.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Quick Links
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-600 transition-colors hover:text-navy"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">Email</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE.supportEmail}`}
                    className="break-all text-slate-600 transition-colors hover:text-navy"
                  >
                    {SITE.supportEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.hrEmail}`}
                    className="break-all text-slate-600 transition-colors hover:text-navy"
                  >
                    {SITE.hrEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {SITE.name}. All rights reserved.
            </p>
            <p className="mt-2 sm:mt-0">{SITE.domain}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
