import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  title: "CrateTour",
  description: "Collection + Shows + Stickers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Nav />
        <main className="max-w-5xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
