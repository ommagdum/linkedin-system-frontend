export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink p-8 space-y-6">
      <div className="rounded-2xl border border-border-hairline bg-surface p-6 max-w-md space-y-4">
        <div>
          <p className="text-base font-semibold text-subheading">Ember token test</p>
          <p className="text-sm text-body mt-1">
            Body copy in neutral gray, with an{" "}
            <a href="#" className="text-ember-text underline underline-offset-4">
              accent link
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="rounded-full bg-ember-solid hover:bg-ember-solid-hover text-white px-4 py-2 text-sm font-medium transition-colors"
          >
            Ember solid
          </button>

          <span className="rounded-full bg-ember-tint border border-ember-tint-border text-ember-tint-text px-3 py-1 text-xs font-medium">
            React
          </span>

          <button
            type="button"
            onClick={() => document.documentElement.classList.toggle("dark")}
            className="rounded-full border border-border-hairline bg-canvas px-4 py-2 text-sm font-medium"
          >
            Toggle dark
          </button>
        </div>

        <div className="flex gap-4 text-xs font-medium pt-2 border-t border-border-hairline">
          <span className="text-success">● Success</span>
          <span className="text-error">● Error</span>
          <span className="text-warning">● Warning</span>
        </div>
      </div>
    </div>
  );
}