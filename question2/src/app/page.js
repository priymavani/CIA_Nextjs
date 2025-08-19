
'use client';

import Link from 'next/link';
export default function Home() {
  return (
    <div>
      <h1>Question 2</h1>
      <ul>
        <li><Link href="/api/posts">GET: List of Posts</Link></li>
        <li><Link href="/api/posts/1">GET: Post ID 1</Link></li>
      </ul>
    </div>
  );
}
