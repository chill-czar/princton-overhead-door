import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-primary dark:bg-on-primary-fixed w-full py-12 px-margin-desktop">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto">
        <div className="md:col-span-1">
          <div className="text-headline-md font-headline-md text-on-primary mb-4">
            Princeton Overhead Door
          </div>
          <p className="font-body-md text-body-md text-on-primary opacity-80 mb-6">
            © {new Date().getFullYear()} Princeton Overhead Door. Serving Mercer County since 1971.
          </p>
        </div>
        <div className="md:col-span-2">
          <ul className="space-y-3">
            <li>
              <Link
                href="https://maps.google.com/?q=157+North+Post+Rd,+West+Windsor,+NJ+08550"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors"
              >
                157 North Post Rd, West Windsor, NJ 08550
              </Link>
            </li>
            <li>
              <span className="font-body-md text-body-md text-on-primary opacity-80">
                Hours: Mon-Fri 8am-5pm
              </span>
            </li>
          </ul>
        </div>
        <div className="md:col-span-1 flex justify-start md:justify-end gap-4">
          <a
            aria-label="Facebook"
            className="text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined text-[24px]">social_leaderboard</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
