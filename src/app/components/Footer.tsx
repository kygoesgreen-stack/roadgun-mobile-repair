import { areaHref, confirmedAreas } from "@/src/lib/areas";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-600 bg-dark-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold tracking-tight text-white font-[family-name:var(--font-display)]">
              Roadgun<span className="text-orange-500">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-steel-400">
              Professional mobile auto repair serving Jacksonville, NC and
              surrounding areas. We come to you.
            </p>
            <div className="mt-4 flex gap-4">
              <a
                href="https://www.facebook.com/p/Road-gun-Mobile-Repair-61580390874069/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-steel-400 transition-colors hover:text-orange-400"
              >
                Facebook
              </a>
              <a
                href="https://www.yelp.com/biz/road-gun-mobile-repair-jacksonville"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-steel-400 transition-colors hover:text-orange-400"
              >
                Yelp
              </a>
              <a
                href="https://www.mapquest.com/us/north-carolina/road-gun-mobile-repair-790639151"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-steel-400 transition-colors hover:text-orange-400"
              >
                MapQuest
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <div className="mt-3 space-y-2">
              <a
                href="tel:+19103589027"
                className="block text-sm text-steel-400 transition-colors hover:text-orange-400"
              >
                (910) 358-9027
              </a>
              <a
                href="mailto:roadgun.repair@gmail.com"
                className="block text-sm text-steel-400 transition-colors hover:text-orange-400"
              >
                roadgun.repair@gmail.com
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="text-sm font-semibold text-white">Hours</p>
            <div className="mt-3 space-y-1">
              <p className="text-sm text-steel-400">Monday - Friday</p>
              <p className="text-sm text-steel-400">6:00 AM - 6:00 PM</p>
              <p className="text-sm text-steel-400">Saturday - Sunday</p>
              <p className="text-sm text-steel-400">Closed</p>
            </div>
          </div>

          {/* Service Area */}
          <div>
            <p className="text-sm font-semibold text-white">Service Area</p>
            <div className="mt-3 space-y-1">
              {confirmedAreas.map((a) => (
                <a
                  key={a.slug}
                  href={areaHref(a)}
                  className="block text-sm text-steel-400 transition-colors hover:text-orange-400"
                >
                  {a.town}, NC
                </a>
              ))}
              <a
                href="/services/"
                className="block pt-2 text-sm font-semibold text-steel-300 transition-colors hover:text-orange-400"
              >
                All services
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-dark-600 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-steel-500">
              &copy; {year} Roadgun Mobile Repair. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-steel-500">
              <a
                href="/dispatch-policy/"
                className="transition-colors hover:text-orange-400"
              >
                Dispatch Policy
              </a>
              <a
                href="/privacy-policy/"
                className="transition-colors hover:text-orange-400"
              >
                Privacy Policy
              </a>
              <a
                href="/terms/"
                className="transition-colors hover:text-orange-400"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
