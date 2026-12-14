// The quiz pages are served from /public/quiz (see next.config.mjs).
// This layout is only used for Next.js's own pages (e.g. 404).
export const metadata = { title: "Peptbay" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
