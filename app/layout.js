import "../styles/globals.css";

export const metadata = {
  title: "Controle Financeiro Pessoal",
  description: "Frontend em React/Next.js para controle financeiro pessoal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
