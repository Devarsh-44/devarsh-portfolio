import { contact, services } from "@/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceList } from "./ServiceList";

/**
 * Home-page Services section: disciplines from RCintel without pricing.
 */
export function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index={4}
          eyebrow={services.eyebrow}
          heading={services.heading}
          aside={
            <p className="text-base font-medium leading-snug text-chalk sm:text-lg">
              {services.intro}
            </p>
          }
        />

        <div className="mt-14">
          <ServiceList
            items={services.items}
            deliverablesLabel={services.deliverablesLabel}
            seenInLabel={services.seenInLabel}
            pageLinkLabel={services.pageLinkLabel}
            expandLabel={services.expandLabel}
            collapseLabel={services.collapseLabel}
            ctaLabel={services.ctaLabel}
            chatLabel={services.chatLabel}
            bookingHref={contact.booking}
          />
        </div>
      </div>
    </section>
  );
}
