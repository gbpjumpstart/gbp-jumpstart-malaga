
export const metadata = {
  title: "GBP Jumpstart Málaga — Google Profile in 72h",
  description: "Done-for-you Google Business Profile makeover in 72 hours. Flat €399. Málaga & Costa del Sol.",
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
