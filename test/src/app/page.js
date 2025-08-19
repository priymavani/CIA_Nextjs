'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <h1>Question 1</h1>
      <ul>
        <li><Link href="/mui/drawer">/mui/drawer</Link></li>
        <li><Link href="/mui/button">/mui/button</Link></li>
        <li><Link href="/mui/card">/mui/card</Link></li>
        <li><Link href="/mui/dialog">/mui/dialog</Link></li>
        <li><Link href="/mui/typography">/mui/typography</Link></li>
        <li><Link href="/mui/navigation/appbar">/mui/navigation/appbar</Link></li>
        <li><Link href="/mui/navigation/tabs">/mui/navigation/tabs</Link></li>
        <li><Link href="/profile/yourname">/profile/[username]</Link></li>
        <li><Link href="/blog/123">/blog/[id]</Link></li>
      </ul>
    </div>
  );
}