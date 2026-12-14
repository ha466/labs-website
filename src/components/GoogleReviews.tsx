import { ArrowUpRight, Star } from "lucide-react";
import { GOOGLE_LISTING } from "@/lib/google-listing";
import { LAB } from "@/lib/lab";
import { useT } from "@/lib/i18n";

export function GoogleReviews() {
  const t = useT();
  return (
    <section className="container-site mt-16" aria-labelledby="google-reviews-title">
      <div className="rounded-3xl border bg-secondary/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 max-w-full">
            <p className="text-sm font-bold text-primary">
              {t("FROM OUR GOOGLE LISTING", "எங்கள் Google பட்டியலிலிருந்து")}
            </p>
            <h2
              id="google-reviews-title"
              className="mt-2 wrap-anywhere text-3xl font-bold text-primary-deep"
            >
              {t("What our visitors say", "எங்கள் வாடிக்கையாளர்களின் கருத்துகள்")}
            </h2>
            <p lang="en" className="mt-4 flex items-center gap-2 font-bold text-primary-deep">
              <Star aria-hidden="true" className="h-5 w-5 shrink-0 fill-current" />
              {GOOGLE_LISTING.rating}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {t(
                "Listing snapshot supplied on December 14, 2026. See Google for current details.",
                "டிசம்பர் 14, 2026 அன்று வழங்கப்பட்ட பட்டியல் விவரங்கள். தற்போதைய தகவல்களுக்கு Google-ல் பார்க்கவும்.",
              )}
            </p>
          </div>
          <a
            href={LAB.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-3 font-semibold text-primary"
          >
            {t("View on Google Maps", "Google Maps-ல் பார்க்க")}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_LISTING.reviews.map((review) => (
            <figure
              key={review.name}
              lang="en"
              className="flex flex-col justify-between rounded-2xl border bg-card p-6"
            >
              <blockquote className="leading-relaxed">{review.text}</blockquote>
              <figcaption className="mt-5 font-bold text-primary-deep">{review.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 border-t pt-6">
          <p className="text-sm font-semibold text-primary-deep">
            {t("Google listing description", "Google பட்டியல் விளக்கம்")}
          </p>
          <p lang="en" className="mt-2 max-w-4xl text-muted-foreground">
            {GOOGLE_LISTING.description}
          </p>
        </div>
      </div>
    </section>
  );
}
