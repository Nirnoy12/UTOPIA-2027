import { ButtonLink } from "@/components/site/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center justify-center px-6 pt-32 text-center">
      <div className="flex flex-col items-center">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-jade">Error 404</p>
        <h1 className="mt-6 font-display text-[clamp(5rem,20vw,16rem)] leading-none text-outline">404</h1>
        <p className="mt-6 max-w-md text-foreground/70">That courtyard does not exist yet. Head back to the main stage.</p>
        <div className="mt-10">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
