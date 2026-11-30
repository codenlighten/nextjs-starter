"use client";
import { useActionState } from "react";
import { addNote, type FormState } from "./actions";

const initial: FormState = { errors: {}, values: { title: "", body: "" } };

export function NoteForm() {
  const [state, action, pending] = useActionState(addNote, initial);
  return (
    <form action={action} noValidate>
      <label>
        Title
        <input name="title" defaultValue={state.values.title} maxLength={120} aria-invalid={!!state.errors.title} />
        {state.errors.title && <span className="error">{state.errors.title}</span>}
      </label>
      <label>
        Body
        <textarea name="body" defaultValue={state.values.body} rows={3} />
        {state.errors.body && <span className="error">{state.errors.body}</span>}
      </label>
      <button type="submit" disabled={pending}>Add note</button>
    </form>
  );
}
