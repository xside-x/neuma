import { t, type Dictionary } from "intlayer";

const pageContent = {
  key: "page",
  content: {
    getStarted: t({
        en: "Get started by editing",
        ru: "Начнем же ебошить",
      }),
  },
} satisfies Dictionary;

export default pageContent;