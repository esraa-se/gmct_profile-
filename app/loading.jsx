export default function GlobalLoading() {
  return (
    <div className="gmct-route-loader" role="status" aria-live="polite" aria-label="جاري تحميل الصفحة">
      <div className="gmct-route-loader-card">
        <div className="gmct-route-spinner" aria-hidden="true">
          <span className="gmct-route-ring" />
          <img src="/gmct-logo.png" alt="" />
        </div>
        <span className="gmct-route-label">جاري التحميل…</span>
        <div className="gmct-route-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
