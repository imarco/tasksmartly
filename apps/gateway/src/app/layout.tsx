import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TaskSmartly API Gateway',
  description: 'API Gateway for TaskSmartly',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
