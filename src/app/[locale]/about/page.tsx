import type { FC } from "react";
import { type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider, useIntlayer } from "next-intlayer/server";


const AboutContent: FC = () => {
  const content = useIntlayer("about");
  return (
    <>
      <p>{content.message}</p>
    </>
  );
};


const About: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;

  return (
    <IntlayerServerProvider locale={locale}>
      <AboutContent />
    </IntlayerServerProvider>
  );
};

export default About;