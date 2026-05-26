import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="relative bg-primary text-on-primary py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl mb-6">
              Serving Mercer County Since 1971.
            </h1>
            <p className="font-body-lg text-body-lg text-inverse-primary mb-8 opacity-90">
              For over half a century, Princeton Overhead Door has been the trusted name in garage door installation and repair. A family-owned legacy built on reliability, craftsmanship, and local pride in West Windsor, NJ.
            </p>
            <div className="inline-flex items-center space-x-2 bg-on-tertiary-container text-on-primary font-label-md text-label-md px-4 py-2 rounded-DEFAULT uppercase tracking-wider">
              <span className="material-symbols-outlined fill-icon text-lg">verified</span>
              <span>50+ Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story (Bento Layout) */}
      <section className="py-20 md:py-32 bg-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 text-center md:text-left">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Our Heritage</h2>
            <div className="w-24 h-1 bg-on-tertiary-container mx-auto md:mx-0"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Main Story Card */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-lg ambient-shadow border-t-4 border-primary p-8 md:p-12 bento-hover">
              <h3 className="font-headline-md text-headline-md text-primary mb-6">The Goldman Legacy</h3>
              <div className="space-y-6 font-body-md text-body-md text-on-surface-variant">
                <p>
                  Founded by Martin Goldman in 1971, Princeton Overhead Door started with a simple premise: provide sturdy, reliable doors and service them with unmatched technical expertise. What began as a small operation out of West Windsor, NJ, quickly grew through word-of-mouth recommendations from satisfied homeowners and commercial property managers.
                </p>
                <p>
                  Today, we remain fiercely family-owned. The values Martin instilled—integrity, promptness, and treating every home as if it were our own—continue to drive our daily operations. We aren&apos;t just a service company; we are your neighbors.
                </p>
              </div>
            </div>

            {/* Image Card */}
            <div className="md:col-span-4 bg-surface-container-high rounded-lg overflow-hidden ambient-shadow h-64 md:h-auto relative bento-hover">
              <Image
                alt="Vintage tools and blueprints representing craftsmanship"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Qj0uFYOCaGxbNSpr24Gp3KpV50dVE2Cda4cOXstfsO48j77Be53X8643pwOeAbVXE2SuATQbKC3ND3C6i1UViswnCkm-sz-8zoU2bS6KdIUgSmxNRgIePMfN_CPCWkaNqxBS7beXIJ0RVQpl2dLAzoCQXZINWgqEJ9fFWOLlZX-q7YKFKoYSPHy2bmYBOTyNWv90CHJNhih5tc0-vOtxhyVIx7e1h3VXZDltCM-RHc80iTfmmPathNPySqyTpo4XksIg23ClQpwt"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary opacity-20"></div>
            </div>

            {/* Location Card */}
            <div className="md:col-span-5 bg-surface-container-lowest rounded-lg ambient-shadow p-8 flex flex-col justify-center border border-outline-variant bento-hover">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined fill-icon text-2xl">location_on</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">Our Home Base</h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-2">
                Deeply rooted in Mercer County, our headquarters serves as the dispatch point for all our expert technicians.
              </p>
              <p className="font-label-md text-label-md text-primary mt-4">
                157 North Post Rd<br />
                West Windsor, NJ 08550
              </p>
            </div>

            {/* Visual Accent Card */}
            <div className="md:col-span-7 bg-surface-container-lowest rounded-lg overflow-hidden ambient-shadow h-64 md:h-auto relative bento-hover">
              <Image
                alt="Modern industrial garage door"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT88quTyEq4L1YM8QG8iIw8U8N9Gxv7gK3a6VVcTayqHCGKP4J4GpDiGYiR-cZ5sry0OdXqtVk0gLxLCAX2aOyPRQ0F914jLE23m6K20chxyceoJv2wOhy0k-YOjQZowGwCDRoq1j41O2Y-sEfd0gS6UPjokWM65zAtE0nSKx7URAaa4-nTywUYqzyQXqUONY5X3Y0XcvUYGDC0760RmWsa1FnSMRnk1yPFeYcj4Q54RhrXNxoOwYeGYlXWWhXSmI30W2VkR3ueako"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-16 text-center">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Why Choose Us?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              We bring an industrial-grade work ethic to every residential and commercial project.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Point 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-lg ambient-shadow border border-outline-variant text-center bento-hover">
              <div className="w-16 h-16 mx-auto bg-primary text-on-primary rounded-DEFAULT flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">history</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4">50+ Years Experience</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Decades of hands-on technical expertise handling every make, model, and mechanism. We&apos;ve seen it all and fixed it all.
              </p>
            </div>
            {/* Point 2 */}
            <div className="bg-surface-container-lowest p-8 rounded-lg ambient-shadow border border-outline-variant text-center bento-hover">
              <div className="w-16 h-16 mx-auto bg-primary text-on-primary rounded-DEFAULT flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">map</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4">Local Expertise</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Serving Mercer County isn&apos;t just a service area; it&apos;s our community. We understand local architecture, weather challenges, and building codes.
              </p>
            </div>
            {/* Point 3 */}
            <div className="bg-surface-container-lowest p-8 rounded-lg ambient-shadow border border-outline-variant text-center bento-hover">
              <div className="w-16 h-16 mx-auto bg-primary text-on-primary rounded-DEFAULT flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">engineering</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4">Reliable Craftsmanship</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We don&apos;t cut corners. From heavy-duty springs to smart operators, we install systems engineered for durability and safety.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
