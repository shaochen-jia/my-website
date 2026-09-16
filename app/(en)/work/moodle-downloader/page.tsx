import MoodleCase from "../../../_views/moodle-case";
import { copy } from "../../../../content/copy";
import { alternates } from "../../../../lib/i18n";

export const metadata = {
  ...copy("en").moodleCase.meta,
  alternates: alternates("en", "/work/moodle-downloader"),
};

export default function Page() {
  return <MoodleCase lang="en" />;
}
