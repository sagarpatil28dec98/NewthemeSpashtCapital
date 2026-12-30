import './globals.css';

export const metadata = {
  title: 'Spasht Capital | Admin Panel',
  description: 'Standalone Administration Panel for Spasht Capital Private Limited',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
