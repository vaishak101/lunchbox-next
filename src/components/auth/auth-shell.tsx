/** Shared frame for the auth pages: original "Hello," title + light description. */
export function AuthShell({
  title,
  description,
  children,
  aside,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="py-10 md:py-16">
      <div className="container-lb grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="max-w-2xl">
          <h2 className="animate-fade-up text-page font-bold">{title}</h2>
          <p className="mb-8 animate-fade-up text-body-lg font-light [animation-delay:80ms]">{description}</p>
          <div className="animate-fade-up [animation-delay:160ms]">{children}</div>
        </div>
        {aside && <aside className="animate-fade-up [animation-delay:240ms] lg:mt-24">{aside}</aside>}
      </div>
    </section>
  );
}
