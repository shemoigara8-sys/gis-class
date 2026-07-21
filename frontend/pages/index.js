import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [lessons, setLessons] = useState([]);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/lessons`)
      .then(r => r.json())
      .then(setLessons)
      .catch(console.error);
  }, []);
  return (
    <div style={{ padding: 20 }}>
      <h1>GIS Learning Platform — MVP</h1>
      <p>Welcome — sample lessons and map demo.</p>
      <h2>Lessons</h2>
      <ul>
        {lessons.map(l => (
          <li key={l.slug}>
            <Link href={`/lesson/${l.slug}`}>
              <a>{l.title}</a>
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/map"><a>Open Map Demo</a></Link>
      </p>
    </div>
  );
}
