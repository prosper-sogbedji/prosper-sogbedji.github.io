import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoteDetailPageView } from "@/components/views/NoteDetailPageView";
import { ENGINEERING_NOTES, getNoteBySlug } from "@/data/notes";

interface EnglishNotePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ENGINEERING_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: EnglishNotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: "Note not found" };
  return {
    title: note.title.en,
    description: note.summary.en,
    alternates: {
      languages: { fr: `/blog/${slug}`, en: `/en/blog/${slug}` },
    },
  };
}

export default async function EnglishNoteDetailPage({
  params,
}: EnglishNotePageProps) {
  const { slug } = await params;
  const idx = ENGINEERING_NOTES.findIndex((n) => n.slug === slug);
  if (idx === -1) notFound();

  return (
    <NoteDetailPageView
      locale="en"
      note={ENGINEERING_NOTES[idx]}
      nextNote={ENGINEERING_NOTES[(idx + 1) % ENGINEERING_NOTES.length]}
    />
  );
}
