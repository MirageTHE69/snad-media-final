import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SNAD Media",
    short_name: "SNAD",
    description: "Creative, media and technology agency in Vadodara.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF4DC",
    theme_color: "#E3101B",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
