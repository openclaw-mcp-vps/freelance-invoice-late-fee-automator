import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Late Fee Automator – Auto-add late fees to overdue invoices",
  description: "Automatically calculate and apply late fees to overdue invoices. Connects to your invoice system, sends payment reminders, and enforces your payment terms."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d3bd4385-3cb4-419c-b1dd-5c4dac4f7c11"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
