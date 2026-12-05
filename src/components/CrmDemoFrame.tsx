import CrmDemo from "./CrmDemo";

export default function CrmDemoFrame() {
  return <section className="crm-demo-frame" aria-label="Demo de BZ Management">
    <div className="crm-demo-toolbar"><strong>BZ Management</strong><span>Datos de ejemplo</span></div>
    <CrmDemo />
  </section>;
}
