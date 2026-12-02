const TALLY_FORM_ID = "Z92rJ5";

export default function SpaceForumPage() {
  return (
    <div className="fixed inset-0 h-dvh w-full overflow-hidden">
      <iframe
        className="absolute inset-0 size-full border-0"
        src={`https://tally.so/embed/${TALLY_FORM_ID}`}
        loading="eager"
        title="Formulario de inscripción al Space Forum de Ad Astra UC3M"
      />
    </div>
  );
}
