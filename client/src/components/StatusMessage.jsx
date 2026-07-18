export default function StatusMessage({ title, detail, action, compact = false }) {
  return (
    <div className={`${compact ? "grid min-h-28 place-items-center rounded-card border border-dashed border-slate-300 bg-slate-50 p-4" : "panel grid min-h-40 place-items-center"} text-center`}>
      <div>
        <h2 className="text-xl font-black">{title}</h2>
        {detail ? <p className="mt-2 text-sm text-muted">{detail}</p> : null}
        {action ? <div className="mt-4">{action}</div> : null}
      </div>
    </div>
  );
}
