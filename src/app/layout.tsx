import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Unique Website",
  description: "Next.js 15 + TailwindCSS project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide">
              UniqueSite
            </h1>
            <ul className="flex space-x-6 font-medium">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center py-6 mt-12 text-gray-600 text-sm">
          © {new Date().getFullYear()} UniqueSite. Crafted with Next.js & TailwindCSS.
        </footer>
      </body>
    </html>
  );
}
