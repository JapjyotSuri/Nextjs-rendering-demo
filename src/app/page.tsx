import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Next.js Rendering Demo</h1>

      <ul>
        <li>
          <Link href="/ssr">SSR Demo</Link>
        </li>
        <li>
          <Link href="/ssg">SSG Demo</Link>
        </li>
        <li>
          <Link href="/isr">ISR Demo</Link>
        </li>
        <li>
          <Link href="/csr">CSR Demo</Link>
        </li>
      </ul>
    </main>
  );
}
