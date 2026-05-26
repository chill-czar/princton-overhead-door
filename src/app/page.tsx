import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <header className="relative min-h-[819px] flex items-center justify-center overflow-hidden bg-primary-container">
        {/* Hero Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            alt="Beautiful residential garage door"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7SMFwkaysfJ77b6VbI6Bs9h41wcwhXJCZlVeYx9kaX570stsNYt7gpj3g1ACUQosXId-vOS9icMU9n60AGdxONBnYsob8FCLOu2vBI7R2IJVwLTeCEYvfOd1pRmUyUGqQqaOm61wFpkfwrSQVDlH6l--3RhyJWHhfltFwZdfJzWOr7EYC8_jZ0JI8N9uram8e9QMMfyzdbsJLHelvQl3hImAw-4FUHRQssCx4DszllTYYRPKWEHJVHNpQSErMCNm5tck74TOd-9DY"
            fill
            className="object-cover opacity-40 mix-blend-multiply"
            priority
          />
        </div>
        <div className="relative z-10 w-full max-w-container-max px-margin-mobile md:px-margin-desktop mx-auto flex flex-col md:flex-row items-center gap-gutter">
          <div className="w-full md:w-2/3 text-left">
            <div className="inline-flex items-center gap-2 bg-surface-container-lowest/10 backdrop-blur-sm border border-surface-container-lowest/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
              <span className="text-on-primary font-label-md text-label-md">
                Serving Mercer County Since 1971
              </span>
            </div>
            <h1 className="text-headline-xl-mobile md:text-headline-xl font-headline-xl-mobile md:font-headline-xl text-on-primary mb-6">
              Expert Garage Door Services in Mercer County Since 1971
            </h1>
            <p className="text-body-lg font-body-lg text-primary-fixed mb-8 max-w-2xl opacity-90">
              Family-owned and operated for over 50 years. Professional
              installation, repair, and maintenance for residential and
              commercial properties. Built on reliability, professionalism, and
              strength.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="bg-on-tertiary-container text-on-primary font-label-md text-label-md px-6 py-3 rounded-DEFAULT hover:bg-tertiary-container transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                View Services
                <span className="material-symbols-outlined text-[20px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href="tel:+6097990085"
                className="bg-primary-container border-2 border-on-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded-DEFAULT hover:bg-primary transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                Call Now: +6097990085
              </a>
            </div>
          </div>
          {/* Trust Badge Card */}
          <div className="hidden md:block w-full md:w-1/3">
            <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm border-t-4 border-primary transform translate-y-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-primary-container p-3 rounded-DEFAULT text-on-primary">
                  <span className="material-symbols-outlined text-[32px]">
                    verified_user
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary">
                    Established 1971
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Over 50 Years of Excellence
                  </p>
                </div>
              </div>
              <hr className="border-outline-variant my-4" />
              <p className="font-body-md text-body-md text-on-surface">
                Proudly serving West Windsor and all of Mercer County with
                unmatched technical expertise and durable solutions.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Services Grid */}
      <section className="py-24 bg-surface hero-pattern relative" id="services">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-headline-lg font-headline-lg text-primary mb-4">
              Comprehensive Overhead Door Solutions
            </h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Engineered for durability. Delivered with professional precision.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Installation */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-sm border-t-4 border-primary hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-surface-container-low w-16 h-16 rounded-DEFAULT flex items-center justify-center mb-6 text-primary">
                <span
                  className="material-symbols-outlined text-[36px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  door_front
                </span>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-3">
                Professional Installation
              </h3>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Expert fitting of high-quality residential and commercial
                overhead doors, ensuring long-lasting performance and aesthetic
                appeal.
              </p>
              <Link
                href="/services"
                className="text-primary font-label-md text-label-md inline-flex items-center gap-1 hover:text-on-tertiary-container transition-colors"
              >
                Learn More <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Link>
            </div>

            {/* Repair */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-sm border-t-4 border-primary hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-surface-container-low w-16 h-16 rounded-DEFAULT flex items-center justify-center mb-6 text-primary">
                <span
                  className="material-symbols-outlined text-[36px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  build
                </span>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-3">
                Maintenance & Repair
              </h3>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Comprehensive diagnostic and repair services for springs,
                cables, openers, and structural components to restore full
                functionality.
              </p>
              <Link
                href="/services"
                className="text-primary font-label-md text-label-md inline-flex items-center gap-1 hover:text-on-tertiary-container transition-colors"
              >
                Learn More <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Link>
            </div>

            {/* Emergency */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-sm border-t-4 border-on-tertiary-container hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-error-container w-16 h-16 rounded-DEFAULT flex items-center justify-center mb-6 text-on-error-container">
                <span
                  className="material-symbols-outlined text-[36px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  emergency
                </span>
              </div>
              <h3 className="text-headline-md font-headline-md text-primary mb-3">
                Emergency Service
              </h3>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Rapid response for urgent overhead door malfunctions that
                compromise the security or safety of your property.
              </p>
              <a
                href="tel:+6097990085"
                className="text-on-tertiary-container font-label-md text-label-md inline-flex items-center gap-1 hover:text-tertiary-container transition-colors"
              >
                Call for Emergency <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
