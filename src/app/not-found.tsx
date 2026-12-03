import { ButtonLink, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="bg-paper py-28 lg:py-40">
      <Container className="max-w-3xl text-center">
        <p className="text-lg font-semibold text-violet-700">Page not found</p>
        <h1 className="mt-4 text-[clamp(2.4rem,5vw,3.6rem)] text-indigo">We couldn&apos;t find that page.</h1>
        <p className="mx-auto mt-5 max-w-xl text-xl text-body">The page may have moved as part of our new website. These links will help you find your way.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/courses" variant="outline">
            Browse courses
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
