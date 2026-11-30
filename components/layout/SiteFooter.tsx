import { ClaimText, claimString } from "@/components/ui/ClaimText";
import { ChannelValue, shownChannels } from "@/components/ui/ContactChannels";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { certificates } from "@/data/certificates";
import { company } from "@/data/company";
import { socials } from "@/data/contact";
import { navigation, primaryAction } from "@/data/navigation";

const LABEL = "type-annotation text-ink-muted";
const LIST = "flex flex-col gap-1 type-body";

/**
 * Closes every page: a dark panel on the light page, holding the brand
 * glyph large in paper white, beside three calm link columns, then a strip with the
 * copyright and registrations. The glyph is the footer's one big element,
 * with the approved vision line under it; nothing else competes: no call
 * to action (the header carries it), no product status. The page around it stays paper
 * and the panel is Lab (owner request, 25 Nov 2026).
 */
export function SiteFooter() {
  const channels = shownChannels();
  const registrations = certificates.filter(
    (cert) => claimString(cert.number) !== null,
  );
  const pages = [...navigation, primaryAction];
  const vision = claimString(company.vision) !== null;

  return (
    <footer data-env="sheet" className="relative z-content">
      <Container className="py-8">
        <div data-env="lab" className="bg-ground p-3 md:p-5">
          <div className="grid gap-x-gutter gap-y-5 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Paper at a quarter strength: light against the panel, but
                  soft enough that the links still read first. The
                  logo is a raster, so a mask gives a flat silhouette; an
                  outline isn't possible. */}
              <span
                aria-hidden="true"
                className="block aspect-square w-[min(100%,12rem)] bg-paper/25 md:w-[16rem] lg:w-[min(100%,22rem)]"
                style={{
                  maskImage: "url(/brand/infintin-glyph.png)",
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                }}
              />
              {vision && (
                <p className="measure type-lede text-ink-muted">
                  <ClaimText id={company.vision} />
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-x-gutter gap-y-4 md:grid-cols-3 lg:col-span-7">
              <nav
                aria-labelledby="footer-pages"
                className="flex flex-col gap-2"
              >
                <h2 id="footer-pages" className={LABEL}>
                  Pages
                </h2>
                <ul className={LIST}>
                  {pages.map((page) => (
                    <li key={page.href}>
                      <TextLink href={page.href}>{page.label}</TextLink>
                    </li>
                  ))}
                </ul>
              </nav>

              {channels.length > 0 && (
                <section
                  aria-labelledby="footer-contact"
                  className="col-span-2 flex flex-col gap-2 md:col-span-1"
                >
                  <h2 id="footer-contact" className={LABEL}>
                    Contact
                  </h2>
                  <ul className={LIST}>
                    {channels.map((channel) => (
                      <li key={channel.kind}>
                        <ChannelValue channel={channel} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {socials.length > 0 && (
                <section
                  aria-labelledby="footer-profiles"
                  className="row-start-1 col-start-2 flex flex-col gap-2 md:row-start-auto md:col-start-auto"
                >
                  <h2 id="footer-profiles" className={LABEL}>
                    Profiles
                  </h2>
                  <ul className={LIST}>
                    {socials.map((social) => (
                      <li key={social.href}>
                        {/* LinkedIn is the only profile; its mark stands in
                            for the name. A second network needs its own. */}
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="-m-1 inline-block p-1 hover:text-accent"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-[1.5em]"
                          >
                            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                          </svg>
                          <span className="sr-only">
                            {social.label} (opens in a new tab)
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 rule-hairline pt-3 md:flex-row md:items-baseline md:justify-between">
            <p className="type-annotation text-ink-muted">© {company.name}</p>
            {registrations.length > 0 && (
              <dl className="flex flex-col gap-1 sm:flex-row sm:gap-x-4">
                {registrations.map((cert) => (
                  <div key={cert.id} className="flex items-baseline gap-1">
                    <dt className="type-annotation text-ink-muted">
                      {cert.register}
                    </dt>
                    <dd className="type-data text-ink">
                      <ClaimText id={cert.number} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
