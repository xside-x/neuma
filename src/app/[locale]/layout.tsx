import { type NextLayoutIntlayer, IntlayerClientProvider } from "next-intlayer";
import { Inter } from "next/font/google";
import { getHTMLTextDir, getIntlayer, getMultilingualUrls } from "intlayer";
import type { Metadata } from "next";
import type { LocalPromiseParams } from "next-intlayer";
import { ThemeProvider } from "@/components/theme-provider"

export { generateStaticParams } from "next-intlayer";

const inter = Inter({ subsets: ["latin"] });

export const generateMetadata = async ({
 params,
}: LocalPromiseParams): Promise<Metadata> => {
  const { locale } = await params;
  const metadata = getIntlayer("page-metadata", locale);

  return {
    ...metadata,
    alternates: {
      languages: getMultilingualUrls("/"),
    },
  };
};


const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
  const { locale } = await params;

  return (
    <html lang={locale} dir={getHTMLTextDir(locale)} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <IntlayerClientProvider locale={locale}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          {children}
          </ThemeProvider>
        </IntlayerClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;