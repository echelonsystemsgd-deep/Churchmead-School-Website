import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Churchmead Church of England School",
    short_name: "Churchmead",
    description:
      "Churchmead Church of England School in Datchet, Berkshire. Secondary education and Sixth Form rooted in Courage, Compassion and Commitment.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#0F1C2E",
    lang: "en-GB",
    icons: [
      {
        src: "/images/churchmead-crest.png",
        sizes: "336x336",
        type: "image/png",
      },
    ],
  };
}
