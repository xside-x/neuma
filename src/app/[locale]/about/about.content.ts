import { t, type Dictionary } from "intlayer";

const aboutContent = {
  key: "about",
  content: {
    message: t({
      en: "From About",
      ru: "Я обо всем",
    }),
  },
} satisfies Dictionary;

export default aboutContent;