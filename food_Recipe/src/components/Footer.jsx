import { Zap } from "lucide-react";

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="mt-12 border-t border-gray-800 bg-gray-900/80">
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <section aria-labelledby="footer-about">
          <div className="flex items-center text-lg font-black tracking-wide text-white">
            <Zap
              aria-hidden="true"
              className="mr-2 h-5 w-5 fill-yellow-400/20 text-yellow-400"
            />
            <span className="text-blue-400">Pro</span>Chef
          </div>
          <h2
            id="footer-about"
            className="mt-5 text-base font-semibold text-yellow-400"
          >
            About ProChef
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            Find recipes from around the world, explore Indian and American
            dishes, and get ingredients and cooking instructions in one place.
          </p>
          <p className="mt-3 text-sm text-gray-400">
            Recipe data provided by{" "}
            <a
              href="https://www.themealdb.com/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-300 underline decoration-blue-500/50 underline-offset-2 hover:text-blue-200"
            >
              TheMealDB
            </a>
            . Some Indian recipes are maintained locally in ProChef.
          </p>
        </section>

        <section aria-labelledby="footer-faq">
          <h2
            id="footer-faq"
            className="mb-4 text-base font-semibold text-yellow-400"
          >
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            <details className="rounded-lg border border-gray-800 bg-gray-950/60 p-4">
              <summary className="cursor-pointer font-medium text-gray-100 marker:text-blue-400">
                How do I find a recipe?
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Search for a dish by name or browse recipes using the cuisine
                links above. If there is no exact search result, ProChef offers
                nearby matches.
              </p>
            </details>
            <details className="rounded-lg border border-gray-800 bg-gray-950/60 p-4">
              <summary className="cursor-pointer font-medium text-gray-100 marker:text-blue-400">
                Where do the recipes come from?
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Most recipes are loaded from TheMealDB. ProChef also includes
                additional local Indian recipes.
              </p>
            </details>
            <details className="rounded-lg border border-gray-800 bg-gray-950/60 p-4">
              <summary className="cursor-pointer font-medium text-gray-100 marker:text-blue-400">
                Why is a recipe image sometimes missing?
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Some locally added recipes do not have a photo, so ProChef
                displays a recipe placeholder instead.
              </p>
            </details>
            <details className="rounded-lg border border-gray-800 bg-gray-950/60 p-4">
              <summary className="cursor-pointer font-medium text-gray-100 marker:text-blue-400">
                Do I need an account to use ProChef?
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                No account is needed to browse recipes or view their details.
              </p>
            </details>
          </div>
        </section>
      </div>

      <p className="mt-8 border-t border-gray-800 pt-5 text-sm text-gray-500">
        © {currentYear} ProChef
      </p>
    </div>
  </footer>
);

export default Footer;
