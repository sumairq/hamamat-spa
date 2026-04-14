import './globals.css';

export const metadata = {
  title: 'Hamamat — Sheabutter Spa Institute',
  description: 'Book your spa experience at Hamamat Sheabutter Spa Institute.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
