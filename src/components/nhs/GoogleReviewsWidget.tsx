"use client";

import { useEffect } from "react";

export function GoogleReviewsWidget({ redesign = false }: { redesign?: boolean }) {
  useEffect(() => {
    const scriptId = "EmbedSocialWidgetScript";
    const existing = document.getElementById(scriptId);
    if (existing) {
      existing.remove();
    }
    const js = document.createElement("script");
    js.id = scriptId;
    js.src = "https://embedsocial.com/cdn/aht.js";
    js.async = true;
    document.getElementsByTagName("head")[0].appendChild(js);
  }, []);

  return (
    <section
      aria-label="Patient Google Reviews"
      className={redesign ? "w-full bg-white" : "w-full py-10 bg-white"}
    >
      <div className={redesign ? "w-full" : "w-[92%] max-w-[1360px] mx-auto"}>
        <div
          className="embedsocial-widget"
          data-ref="afb8e190cd543396a1d790f63a69a999"
        >
          <a
            href="https://embedsocial.com/google-reviews-widget/"
            title="Add Google reviews on a website"
            target="_blank"
            rel="noopener noreferrer"
            className="powered-by-es es-slider"
          >
            <img
              src="https://embedsocial.com/cdn/icon/embedsocial-logo.webp"
              alt="EmbedSocial"
            />
            <span> Google reviews widget </span>
          </a>
        </div>
      </div>
    </section>
  );
}
