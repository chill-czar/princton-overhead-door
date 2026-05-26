import Image from "next/image";

export default function ServiceAreasPage() {
  return (
    <div className="max-w-container-max mx-auto px-margin-desktop py-20 min-h-[819px]">
      <div className="text-center mb-16">
        <h1 className="font-headline-xl text-headline-xl text-primary mb-4">Serving Mercer County & Beyond</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Providing reliable, professional overhead door services to West Windsor and the surrounding communities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Map/Visual Column */}
        <div className="lg:col-span-8 rounded-lg overflow-hidden shadow-sm relative min-h-[400px]">
          <Image
            alt="Map of West Windsor Area"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFUy_Pm9NuErZ7My6w3pYLmv32CuaDfBhE_sxrewwjmvaxOm8caH093opEp4FWcaG9RkzLKlR5h_LCt48aBSHShrdK2IDysp4ChqgSleGm30vHz9qKnvjk00eiI5qaiF8oOxqX8u_b_Gqqt-gjhKcU04Xwu23MiMitZIar6mPrmiHYAOP99v1nLYYUS0sPlgIyGMmVjkwgflFptD2hfVamPoCNsxY-DEkx201OQh-ZCeQ4asFSv-PTU-oMUv1c6TnexUrYcBf_ep8-"
            fill
            className="object-cover"
          />
          {/* Overlay Card */}
          <div className="absolute bottom-6 left-6 bg-surface-container-lowest p-6 rounded-lg shadow-md border-t-4 border-primary max-w-sm">
            <div className="flex items-start gap-4 mb-4">
              <span className="material-symbols-outlined text-on-tertiary-container text-3xl">location_on</span>
              <div>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">Our Headquarters</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Conveniently located at:<br />
                  157 North Post Rd<br />
                  West Windsor, NJ 08550
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Service Areas List & CTA */}
        <div className="lg:col-span-4 flex flex-col gap-gutter">
          {/* Areas Covered Card */}
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-t-4 border-primary h-full">
            <h2 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-on-tertiary-container">map</span>
              Primary Service Areas
            </h2>
            <ul className="space-y-4 font-body-md text-body-md text-on-surface">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                West Windsor
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                Princeton
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                Hamilton
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                Lawrenceville
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                Robbinsville
              </li>
            </ul>
          </div>

          {/* CTA Card */}
          <div className="bg-primary-container p-8 rounded-lg shadow-sm text-center flex flex-col justify-center items-center">
            <span className="material-symbols-outlined text-on-primary text-5xl mb-4">support_agent</span>
            <h3 className="font-headline-md text-headline-md text-on-primary mb-2">Need Service Near You?</h3>
            <p className="font-body-md text-body-md text-primary-fixed-dim mb-6">
              Our technicians are ready to dispatch to your location.
            </p>
            <a
              href="tel:+6097990085"
              className="bg-on-tertiary-container text-on-primary font-label-md text-label-md px-8 py-4 rounded-DEFAULT hover:bg-tertiary-container transition-colors shadow-sm w-full block"
            >
              Call +6097990085 for Service in Your Area
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
