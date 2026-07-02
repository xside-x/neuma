import { Locales, type IntlayerConfig } from "intlayer";

const config: IntlayerConfig = {
  internationalization: {
    locales: [
      Locales.ENGLISH,
      Locales.RUSSIAN
    ],
    defaultLocale: Locales.RUSSIAN,
  },
};

export default config;
