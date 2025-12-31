import { Inter } from 'next/font/google';
// import { AuthProvider } from '@/contexts/AuthContext';
import { AuthProvider }  from '../contexts/AuthContext';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ProjectPulse - Client Feedback & Project Health Tracker',
  description: 'Track project progress, client satisfaction, and delivery risks',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}