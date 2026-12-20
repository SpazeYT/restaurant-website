import './globals.css';

export const metadata = {
  title: 'Restaurant Name',
  description: 'Premium restaurant & cafeteria experience',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}