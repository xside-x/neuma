import { type Dictionary, t } from "intlayer";
import type { Metadata } from "next";

const pageMetadata = {
  key: "page-metadata",
  content: {
    title: t({
      en: "Neuma",
      ru: "Neuma",
    }),
    description: t({
      en: "Manage your tasks with your team",
      ru: "Управляйте задачами вместе с командой",
    }),
  },
} satisfies Dictionary<Metadata>;

export default pageMetadata;

