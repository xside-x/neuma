import type { FC } from "react";
import { type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider, useIntlayer } from "next-intlayer/server";


const PageContent: FC = () => {
  const content = useIntlayer("page");
  return (
    <>
      <p>{content.getStarted}</p>
    </>
  );
};


const Home: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;

  return (
    <IntlayerServerProvider locale={locale}>
      <PageContent />
    </IntlayerServerProvider>
  );
};

export default Home;