import "./globals.css";

export const metadata = {
  title: "Accredian Enterprise | Next-Gen Corporate Training Solutions",
  description:
    "Transform your workforce with Accredian's enterprise training programs. Expert-led, customized learning solutions in Data Science, AI, Leadership, and Digital Transformation for organizations.",
  keywords: [
    "corporate training",
    "enterprise learning",
    "data science training",
    "AI training",
    "leadership development",
    "digital transformation",
    "Accredian",
  ],
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Corporate Training Solutions",
    description:
      "Transform your workforce with Accredian's enterprise training programs.",
    type: "website",
    locale: "en_US",
    siteName: "Accredian Enterprise",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise | Corporate Training Solutions",
    description:
      "Transform your workforce with Accredian's enterprise training programs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
