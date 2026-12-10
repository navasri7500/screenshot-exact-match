import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navasri P — Information Technology Student & Aspiring Developer" },
      {
        name: "description",
        content:
          "Explore the portfolio of Navasri P, a B.Tech Information Technology student interested in software development, web technologies, and practical projects.",
      },
      { property: "og:title", content: "Navasri P — Information Technology Student & Aspiring Developer" },
      {
        property: "og:description",
        content:
          "Explore Navasri P’s education, technical skills, project concepts, certification, and contact details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
