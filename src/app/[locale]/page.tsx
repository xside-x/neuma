import type { FC } from "react";
import { type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider, useIntlayer } from "next-intlayer/server";
import {Button} from "@heroui/react";


const PageContent: FC = () => {
  const content = useIntlayer("page");
  return (
    <>
      <main className="flex min-h-screen items-center justify-center">
        <Button variant="tertiary">{content.getStarted}</Button>
      </main>
    </>
  )
}


const Home: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;

  return (
    <IntlayerServerProvider locale={locale}>
      <PageContent />
    </IntlayerServerProvider>
  );
};

export default Home;