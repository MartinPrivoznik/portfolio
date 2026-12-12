type MessageSectionProps = {
  title: string;
  /** Usually a single call to action. */
  children: React.ReactNode;
};

/** Full-height centred message with an action, for the 404 and error pages. */
export const MessageSection = ({ title, children }: MessageSectionProps) => (
  <section className="container flex min-h-message flex-col items-center justify-center gap-5">
    <h1 className="type-section text-center">{title}</h1>
    {children}
  </section>
);
