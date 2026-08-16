import ProductPage from "./view";

export const metadata = {
  title: "Moodle Downloader — every file from every unit, filed by itself",
  description:
    "A free, open-source Windows app for Monash students. Slides, worksheets, solutions and assignment briefs land in weekly folders on their own, all semester, and lecture recordings become searchable text. It never sees your password.",
  alternates: { canonical: "https://jiashaochen.com/moodle-downloader" },
  openGraph: {
    title: "Moodle Downloader",
    description:
      "Every file from every unit, filed by itself. Free and open source, for Monash students.",
    url: "https://jiashaochen.com/moodle-downloader",
    type: "website",
  },
};

export default function Page() {
  return <ProductPage />;
}
