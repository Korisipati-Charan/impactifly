export default function MetricCard({ label, value, detail }) {
  return (
    <article className="panel">
      <p className="text-xs font-bold uppercase text-muted">{label}</p>
      <strong className="mt-3 block text-3xl">{value}</strong>
      <p className="mt-2 text-sm text-muted">{detail}</p>
    </article>
  );
}
