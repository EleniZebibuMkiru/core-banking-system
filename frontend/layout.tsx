// frontend/app/layout.tsx
import Navbar from '@/components/Navbar';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark"> {/* Default to Dark Mode */}
      <body className="antialiased bg-white dark:bg-zinc-950 light:bg-cream-100 transition-colors duration-300">
        <Navbar />
        <main className="pt-16"> {/* Add padding so content isn't hidden under Navbar */}
          {children}
        </main>
      </body>
    </html>
  );
}