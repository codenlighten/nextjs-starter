import type { Metadata } from "next";
import "./app.css";

export const metadata: Metadata = {
  title: "Notes",
  description: "Next.js starter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
