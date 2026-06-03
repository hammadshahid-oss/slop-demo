import "./globals.css";

export const metadata = {
  title: "Nova Labs — Build Better Software, Effortlessly",
  description:
    "Nova Labs is the all-in-one product studio that helps ambitious teams design, build, and scale beautiful web, mobile & AI products — without the headache.",
  openGraph: {
    title: "Nova Labs — Build Better Software, Effortlessly",
    description:
      "The all-in-one product studio for web, mobile & AI. Loved by 2,000+ teams worldwide.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
