
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "https://notelitis.com";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),

  title: "NOTE LITIS | Sistema de Gestão de Diligências",

  description:
    "Plataforma de gestão e acompanhamento de diligências jurídicas para escritórios de advocacia.",

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "KE5T7xLdmhNSp9y5jBRd1yT98UQkdtiSKdUTm5eBJw0",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
