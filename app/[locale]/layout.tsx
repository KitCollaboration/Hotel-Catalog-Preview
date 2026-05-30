import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import WebContextProvider from "../stores/context-provider";

export const metadata: Metadata = {
  title: "Hotel | Hotel Landing Page Template",
  description:
    "Hotel is a modern and elegant landing page template designed for hotels, resorts, and hospitality businesses. It features a clean and responsive design, making it perfect for showcasing your hotel's amenities, services, and special offers. With its user-friendly interface and customizable components, Hotel allows you to create a stunning online presence that attracts and engages potential guests.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <WebContextProvider>{children}</WebContextProvider>
      </NextIntlClientProvider>
    </>
  );
}
