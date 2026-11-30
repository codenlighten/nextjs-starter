import { connection } from "next/server";
import { getStore } from "@/lib/core/instance";
import { NoteForm } from "./note-form";

export default function Home() {
  return (
    <main>
      <h1>Notes</h1>
      <NoteForm />
      <NotesList />
    </main>
  );
}

// connection() makes this per-request: rendered on every request, with a fresh store read (no prerendering, no cache).
async function NotesList() {
  await connection();
  const { notes } = getStore().list({ limit: 20 });
  if (notes.length === 0) return <p className="empty">No notes yet.</p>;
  return (
    <ul>
      {notes.map((n) => (
        <li key={n.id}>
          <h2>{n.title}</h2>
          {n.body && <p>{n.body}</p>}
          <time dateTime={n.createdAt}>{n.createdAt.slice(0, 16).replace("T", " ")}</time>
        </li>
      ))}
    </ul>
  );
}
