import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "AfriQ Restaurant | Riyadh's Finest African Cuisine",
  description:
    "Experience authentic West African cuisine in the heart of Riyadh. Specializing in Sereh skewers, Jollof Rice, Egusi Soup, Kilishi, and more traditional African dishes.",
  keywords:
    "African restaurant Riyadh, African food Saudi Arabia, Jollof Rice, Suya, Egusi soup, West African cuisine",
  openGraph: {
    title: "AfriQ Restaurant – Authentic African Cuisine in Riyadh",
    description:
      "Journey through the rich flavors of West Africa at AfriQ Restaurant, located in Al Aarid, Riyadh.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#fff",
              border: "1px solid #C9A84C",
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
