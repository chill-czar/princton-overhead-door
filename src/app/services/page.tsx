import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-24">
      {/* Hero Section */}
      <section className="py-16 md:py-24 text-center">
        <h1 className="font-headline-xl text-headline-xl text-primary mb-6">Our Garage Door Services</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto mb-10">
          Professional installation, maintenance, and emergency repairs for residential and commercial overhead doors. Built on strength, engineered for reliability.
        </p>
        <div className="inline-flex items-center gap-2 bg-tertiary-fixed text-on-tertiary-fixed-variant px-4 py-2 rounded-full font-label-md text-label-md">
          <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
          Emergency Service Available 24/7
        </div>
      </section>

      {/* Bento Grid Services */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Residential Installation (Large Card) */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-lg border-t-4 border-primary-container ambient-shadow overflow-hidden flex flex-col md:flex-row group">
          <div
            className="w-full md:w-1/2 min-h-[300px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDlFmrxoNBEeS55MgIX9v_5h3kcmBme350FzCfHf1qBGqj68WENeBp-htMSK-ZOpuOv557adYBpUYNtK3YGg0c7WK1TdK8OZbunGk2WtH1_6dwmuho_f625wPGlhVjRqXmsYAeuWOzBFN8LCGZWYDySSyml25q7lG4XJId9Le2bbgiPoeZlfA6CnAKCkjlHAgBUfK4KQcs-c6tttv2RUeFgq0o8Llk4AeS1khG9a-C1r6qJtyFhBDQmn1udqd3o-ewW_HZunfx1Auwd')",
            }}
          ></div>
          <div className="p-8 w-full md:w-1/2 flex flex-col justify-center bg-surface-container-lowest">
            <div className="w-12 h-12 bg-primary-fixed rounded-DEFAULT flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary-container text-[24px]">home_work</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-primary mb-4">Residential Garage Doors</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Complete new installations and full system replacements. We offer a curated selection of durable, energy-efficient doors tailored to your home&apos;s aesthetic and structural needs.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 font-label-md text-label-md text-primary-container group-hover:text-primary transition-colors mt-auto">
              View Catalog <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Broken Spring (Small Card) */}
        <div className="md:col-span-4 bg-surface-container-lowest rounded-lg border-t-4 border-primary-container ambient-shadow p-8 flex flex-col group">
          <div className="w-12 h-12 bg-surface-variant rounded-DEFAULT flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-on-surface-variant text-[24px]">build</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Broken Spring Replacement</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
            A highly dangerous task requiring technical expertise. Our specialists safely replace torsion and extension springs to restore optimal balance and lifting power.
          </p>
          <Link href="/contact" className="w-full border-2 border-outline text-primary-container font-label-md text-label-md py-3 rounded-DEFAULT hover:border-primary-container transition-colors text-center inline-block">
            Request Service
          </Link>
        </div>

        {/* Garage Door Repair (Half Card) */}
        <div className="md:col-span-6 bg-surface-container-lowest rounded-lg border-t-4 border-primary-container ambient-shadow overflow-hidden group">
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB3r3ok9VJ2BLSofG0tPAJnCf3R-USful6i9703aeTkbAV3O-xmC_Dhwp_xz-3fU-T56mGiLp6WPOc12Tby0-O5_oUMZBCO5QDyxqK82nfmil727y2asdbneQhgtWuwu2JYydEn4QhT0g_7YWJ6FuRWxYOfjWoRqQ2A12xIEIzdS5NfvK8rZXq-5oRjNRLrsN-jzoTXKdGsQAk9RNYRudAL-5v0SyW9UcYmCmOPgHvVGMDmNVbhkNv5quFIvCS-5IKidTYZdX2tYsHl')",
            }}
          ></div>
          <div className="p-8">
            <h2 className="font-headline-md text-headline-md text-primary mb-4">Garage Door Repair</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Comprehensive diagnostics and repair for operators, worn tracks, faulty transmitters, and general structural maintenance to ensure smooth, quiet operation.
            </p>
            <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Motor Diagnostics
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Roller & Track Alignment
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Safety Sensor Calibration
              </li>
            </ul>
          </div>
        </div>

        {/* myQ Smart Tech (Half Card) */}
        <div className="md:col-span-6 bg-primary-container rounded-lg ambient-shadow p-8 flex flex-col justify-center group text-on-primary">
          <div className="w-12 h-12 bg-white/10 rounded-DEFAULT flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-on-primary text-[24px]">router</span>
          </div>
          <h2 className="font-headline-md text-headline-md mb-4">myQ Smart Technology</h2>
          <p className="font-body-md text-body-md opacity-90 mb-8">
            Modernize your access. Seamlessly integrate your overhead door with your smartphone for remote monitoring, scheduling, and secure access management.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 p-4 rounded-DEFAULT border border-white/10">
              <span className="material-symbols-outlined mb-2 block">smartphone</span>
              <span className="font-label-md text-label-md">Remote Control</span>
            </div>
            <div className="bg-white/5 p-4 rounded-DEFAULT border border-white/10">
              <span className="material-symbols-outlined mb-2 block">notifications_active</span>
              <span className="font-label-md text-label-md">Real-time Alerts</span>
            </div>
          </div>
          <button className="bg-on-tertiary-container text-on-primary font-label-md text-label-md py-3 px-6 rounded-DEFAULT hover:opacity-90 transition-opacity self-start">
            Explore Integrations
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-24 bg-surface-container-high rounded-lg p-12 text-center ambient-shadow border border-outline-variant">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Need Immediate Assistance?</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
          Our specialized technicians are on standby for critical repairs and secure installations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="tel:+6097990085" className="bg-on-tertiary-container text-on-primary font-label-md text-label-md py-4 px-8 rounded-DEFAULT shadow-sm hover:opacity-90 transition-opacity">
            Book Emergency Service
          </a>
          <Link href="/contact" className="bg-primary-container text-on-primary font-label-md text-label-md py-4 px-8 rounded-DEFAULT shadow-sm hover:bg-primary transition-colors">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
