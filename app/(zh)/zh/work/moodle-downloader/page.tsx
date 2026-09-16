import MoodleCase from "../../../../_views/moodle-case";
import { copy } from "../../../../../content/copy";
import { alternates } from "../../../../../lib/i18n";

export const metadata = {
  ...copy("zh").moodleCase.meta,
  alternates: alternates("zh", "/work/moodle-downloader"),
};

export default function Page() {
  return <MoodleCase lang="zh" />;
}
