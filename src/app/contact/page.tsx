import Image from "next/image";

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary pt-24 pb-32 px-margin-mobile md:px-margin-desktop overflow-hidden">
        {/* Background Image overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            alt="A close-up view of heavy-duty corrugated steel industrial garage doors"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4AgZGKMNaidGKx1B8MVS9aCeAZmZipGqrBHaEdGJI5jXf444ikOWx-5-cVb-hpD-mFj0l-QBPXtf6ovTQviN1Lomh0Xs-GR3ipIPZtZvyw46wIo3OUIv4w9MrCmL1PyZKE7txinpuItbq8ON7NZD4tlAZPcRs6bQBcnrRGebflNzfQRPf72TyP_cyv0dQezKBqT610WXTUlr8mI6CGQEGzAfuRxYF7g4JcxXFTCyeisFjaaJUtUgMPqalB4zx_On47jHl2H42BeUP"
            fill
            className="object-cover opacity-20 mix-blend-multiply"
          />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto text-center">
          <h1 className="font-headline-xl text-headline-xl text-on-primary mb-4 md:font-headline-xl md:text-headline-xl font-headline-xl-mobile text-headline-xl-mobile">Get In Touch</h1>
          <p className="font-body-lg text-body-lg text-primary-fixed max-w-2xl mx-auto opacity-90">
            Dependable overhead door services for Mercer County since 1971. We&apos;re ready to assist with your residential or commercial needs.
          </p>
        </div>
      </section>

      {/* Contact Grid (Bento Style) */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-16 relative z-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Phone (Primary Emphasis) */}
          <div className="md:col-span-12 lg:col-span-4 bg-primary text-on-primary rounded-xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 opacity-5 text-[180px] transition-transform group-hover:scale-110 duration-500 pointer-events-none">
              <span className="material-symbols-outlined" style={{ fontSize: "inherit", fontVariationSettings: "'FILL' 1" }}>call</span>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-on-tertiary-container rounded-full flex items-center justify-center mb-6 shadow-sm">
                <span className="material-symbols-outlined text-on-error">phone_in_talk</span>
              </div>
              <h2 className="font-label-md text-label-md text-primary-fixed uppercase mb-2">Direct Line</h2>
              <a className="font-headline-lg text-headline-lg hover:text-primary-fixed-dim transition-colors block mb-4" href="tel:+6097990085">
                +6097990085
              </a>
              <p className="font-body-md text-body-md opacity-80 border-t border-primary-container pt-4 mt-auto">
                Available for immediate service dispatch and inquiries.
              </p>
            </div>
          </div>

          {/* Address & Map */}
          <div className="md:col-span-12 lg:col-span-8 bg-surface-container-lowest border-t-4 border-primary rounded-xl shadow-sm flex flex-col md:flex-row overflow-hidden">
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
              <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center mb-6 text-primary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
              </div>
              <h2 className="font-label-md text-label-md text-primary uppercase mb-2">Headquarters</h2>
              <p className="font-headline-md text-headline-md text-on-surface mb-2">
                157 North Post Rd<br />
                West Windsor, NJ 08550
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mt-4">
                Serving Mercer County and surrounding areas with reliable industrial and residential solutions.
              </p>
            </div>
            <div className="md:w-1/2 min-h-[300px] bg-surface-variant relative">
              {/* Map Placeholder Image */}
              <Image
                alt="Map showing location"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-Dc4tyGygIp1ZYHV1KvuWOigBz03brZwfBe_lhVRvaa3Iax9waETGL96wVTXlXLu9sc5Jm9tO5AQFbm06rMZn_RS4crsFu0RB59NqShrVH299AijHnGruhjk0rcnmqUJmUZhwXy23xTJj6VWAfj2Ea1NFfeb_eJJy_SxHlHxaxXxZh_cszCEv4DwX8wc4Q9GzgXmeh3co9CXmYh7v4wUqN9Dldp4QG3jT44KK9oYlA1NzKOAhfIx4X2zyyQkOIbgwXZq1BsmX_HzF"
                fill
                className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
              />
              <div className="absolute inset-0 border-l border-outline-variant/30 hidden md:block"></div>
            </div>
          </div>

          {/* Digital & Fax */}
          <div className="md:col-span-12 lg:col-span-4 bg-surface-container-lowest border-t-4 border-surface-tint rounded-xl shadow-sm p-8 flex flex-col">
            <h2 className="font-label-md text-label-md text-primary uppercase mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-surface-tint">mail</span> Digital & Fax
            </h2>
            <div className="mb-6">
              <p className="font-label-md text-label-md text-on-surface-variant mb-1">Email Address</p>
              <a className="font-body-lg text-body-lg text-primary hover:underline font-semibold break-all" href="mailto:mgoldman55@verizon.net">
                mgoldman55@verizon.net
              </a>
            </div>
            <div className="mt-auto border-t border-surface-container pt-6">
              <p className="font-label-md text-label-md text-on-surface-variant mb-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">print</span> Fax Line
              </p>
              <p className="font-body-lg text-body-lg text-on-surface font-semibold">
                6097990059
              </p>
            </div>
          </div>

          {/* Hours of Operation */}
          <div className="md:col-span-6 lg:col-span-4 bg-surface-container-lowest border-t-4 border-surface-tint rounded-xl shadow-sm p-8">
            <h2 className="font-label-md text-label-md text-primary uppercase mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-surface-tint">schedule</span> Business Hours
            </h2>
            <ul className="space-y-4">
              <li className="flex justify-between items-center border-b border-surface-container pb-2">
                <span className="font-body-md text-body-md text-on-surface font-semibold">Monday</span>
                <span className="font-body-md text-body-md text-on-surface-variant">8:00 AM - 5:00 PM</span>
              </li>
              <li className="flex justify-between items-center opacity-60">
                <span className="font-body-md text-body-md text-on-surface">Tue - Sun</span>
                <span className="font-body-md text-body-md text-on-surface-variant">Emergency Service</span>
              </li>
            </ul>
            <div className="mt-6 bg-surface-container p-4 rounded-lg flex items-start gap-3">
              <span className="material-symbols-outlined text-on-tertiary-container mt-0.5">info</span>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                For emergency repairs outside standard hours, please use our direct line.
              </p>
            </div>
          </div>

          {/* Payments & Social */}
          <div className="md:col-span-6 lg:col-span-4 bg-surface-container-low rounded-xl border border-outline-variant p-8 flex flex-col">
            <div className="mb-8">
              <h2 className="font-label-md text-label-md text-primary uppercase mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-surface-tint">payments</span> Accepted Payments
              </h2>
              <div className="flex gap-3 flex-wrap">
                <span className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-full font-label-md text-label-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">payments</span> Cash
                </span>
                <span className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-full font-label-md text-label-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">account_balance</span> Check
                </span>
              </div>
            </div>
            <div className="mt-auto border-t border-outline-variant/50 pt-6">
              <h2 className="font-label-md text-label-md text-primary uppercase mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-surface-tint">share</span> Connect
              </h2>
              <div className="flex gap-4">
                <a aria-label="Facebook" className="w-10 h-10 bg-primary text-on-primary rounded-DEFAULT flex items-center justify-center hover:bg-primary-container transition-colors shadow-sm" href="#">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>thumb_up</span>
                </a>
                <a aria-label="X (Twitter)" className="w-10 h-10 bg-primary text-on-primary rounded-DEFAULT flex items-center justify-center hover:bg-primary-container transition-colors shadow-sm" href="#">
                  <span className="material-symbols-outlined">tag</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
