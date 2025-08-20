export const metadata = {
  title: "Miguel — Paper XP",
  description: "Site no estilo folha de projeto com rabiscos e escrita animada.",
};

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen font-body">{children}</body>
    </html>
  );
}
