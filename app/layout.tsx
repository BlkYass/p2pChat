import "./globals.css"; // optional, if you want global styles

export const metadata = {
  title: "p2pChat",
  description: "Minimal P2P WebSocket Chat"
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
