import { FaApple, FaGooglePlay } from "react-icons/fa";

import type { Locale } from "@/lib/routes";

type Store = "ios" | "android";

const copy = {
  nl: {
    ios: { top: "Download in de", soon: "Binnenkort in de", name: "App Store" },
    android: { top: "Ontdek het op", soon: "Binnenkort op", name: "Google Play" },
  },
  en: {
    ios: { top: "Download on the", soon: "Coming soon to the", name: "App Store" },
    android: { top: "Get it on", soon: "Coming soon to", name: "Google Play" },
  },
} as const;

/**
 * App Store and Google Play badges. A store link that is `undefined` hides its badge;
 * an empty string shows it as "coming soon", not clickable.
 */
export function StoreButtons({
  locale = "nl",
  appStoreUrl,
  playStoreUrl,
  className = "",
}: {
  locale?: Locale;
  appStoreUrl?: string;
  playStoreUrl?: string;
  className?: string;
}) {
  const stores: [Store, string | undefined][] = [
    ["ios", appStoreUrl],
    ["android", playStoreUrl],
  ];

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {stores
        .filter(([, url]) => url !== undefined)
        .map(([store, url]) => {
          const t = copy[locale][store];
          const Icon = store === "ios" ? FaApple : FaGooglePlay;
          const inner = (
            <>
              <Icon className={`shrink-0 ${store === "ios" ? "h-7 w-7" : "h-6 w-6"}`} aria-hidden="true" />
              <span className="flex flex-col items-start leading-none">
                <span className="text-[0.7rem] font-medium opacity-80">{url ? t.top : t.soon}</span>
                <span className="mt-1 text-lg font-semibold tracking-tight">{t.name}</span>
              </span>
            </>
          );
          const base =
            "inline-flex h-16 min-w-[200px] items-center gap-3 rounded-2xl bg-neutral-950 px-5 text-white shadow-lg shadow-neutral-950/15";

          return url ? (
            <a
              key={store}
              href={url}
              target="_blank"
              rel="noreferrer"
              className={`${base} transition-all hover:scale-[1.02] hover:bg-neutral-900 active:scale-[0.98]`}
            >
              {inner}
            </a>
          ) : (
            <span key={store} aria-disabled="true" className={`${base} cursor-default opacity-70`}>
              {inner}
            </span>
          );
        })}
    </div>
  );
}
