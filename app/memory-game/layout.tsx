import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MindMatch Pro - Memory Card Game',
  description: 'Exercise your memory with this beautiful card matching game',
};

export default function MemoryGameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

