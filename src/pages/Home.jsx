import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground mb-2">Find Your Next Movie</h1>
      <p className="text-muted-foreground mb-8">
        Tell us what you're in the mood for and we'll pick the perfect film.
      </p>

      {/* Preference form placeholder */}
      <div className="rounded-lg border border-border bg-card p-6 mb-8">
        <h2 className="text-lg font-semibold text-card-foreground mb-4">Your Preferences</h2>
        <p className="text-muted-foreground text-sm">Movie preference form coming soon…</p>
      </div>

      {/* Results placeholder */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-card-foreground mb-4">Recommendations</h2>
        <p className="text-muted-foreground text-sm">Results will appear here after you submit your preferences.</p>
      </div>

      <div className="mt-6 flex justify-end">
        <Button disabled>Get Recommendations</Button>
      </div>
    </main>
  )
}
