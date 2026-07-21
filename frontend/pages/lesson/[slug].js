import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Lesson() {
  const router = useRouter();
  const { slug } = router.query;
  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    if (!slug) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/lessons/${slug}`)
      .then(r => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then(setLesson)
      .catch(console.error);
  }, [slug]);

  if (!lesson) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{lesson.slug.replace("-", " ").toUpperCase()}</h1>
      <ReactMarkdown>{lesson.markdown}</ReactMarkdown>
    </div>
  );
}
