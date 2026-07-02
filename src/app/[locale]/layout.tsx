import { type NextLayoutIntlayer, IntlayerClientProvider } from "next-intlayer";
import { Inter } from "next/font/google";
import { getHTMLTextDir } from "intlayer";
import {Metadata} from "next";

export { generateStaticParams } from "next-intlayer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEUMA",
  description: "",
};

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
  const { locale } = await params;
  return (
    <html lang={locale} dir={getHTMLTextDir(locale)}>
    <body className={inter.className}>
    <IntlayerClientProvider locale={locale}>
      {children}
    </IntlayerClientProvider>
    </body>
    </html>
  );
};

export default LocaleLayout;