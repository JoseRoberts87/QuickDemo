import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 font-sans dark:from-zinc-950 dark:to-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-12 py-24 px-8">
        <div className="flex flex-col items-center gap-4">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={24}
            priority
          />
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
            Deployed on Vercel
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            QuickDemo
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            A sample Next.js application with TypeScript and Tailwind CSS,
            deployed to Vercel.
          </p>
        </div>

        <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200 p-6 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Docs{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Find in-depth information about Next.js features and API.
            </p>
          </a>

          <a
            href="https://nextjs.org/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200 p-6 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Learn{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Learn about Next.js in an interactive course with quizzes.
            </p>
          </a>

          <a
            href="https://vercel.com/templates?framework=next.js"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200 p-6 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Templates{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Explore starter templates for Next.js projects.
            </p>
          </a>

          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-zinc-200 p-6 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Deploy{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Deploy your Next.js site to a shareable URL with Vercel.
            </p>
          </a>
        </div>

        <footer className="mt-8 text-sm text-zinc-500 dark:text-zinc-500">
          Built with Next.js &middot; Deployed on Vercel
        </footer>
      </main>
    </div>
  );
}
