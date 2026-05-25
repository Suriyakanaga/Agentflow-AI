export default function PromptInputPanel({ prompt, setPrompt, onGenerate, loading }) {
  return (
    <section className="rounded border border-slate-200 bg-white p-4">
      <label className="text-sm font-medium">Automation prompt</label>
      <textarea
        className="mt-2 min-h-36 w-full rounded border border-slate-300 px-3 py-2"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="When an invoice email arrives, extract the amount, append it to Sheets, and notify Slack."
      />
      <button onClick={onGenerate} disabled={loading} className="mt-3 rounded bg-teal-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">
        {loading ? "Generating..." : "Generate workflow"}
      </button>
    </section>
  );
}
