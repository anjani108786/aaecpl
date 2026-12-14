/* Library: read the first 5 pages free, pay Rs 10 per subject (Razorpay) to download the full PDF.
   The payment backend is the separate "aaecpl-payments-api" (see its README).
   After deploying it, paste its address below, e.g. "https://aaecpl-notes-api.yourname.workers.dev" */
const API_BASE = window.AAECPL_API_BASE || "https://aaecpl-notes-api.anjanikumarsingh-786-7f5.workers.dev";
const PRICE = 10;
const WHATSAPP = "https://wa.me/917739705994";
const RECEIPT_HOURS = 24;
const SUBJECTS = [
  { id: "building-material", title: "Building Material", pages: 126, tags: "cement lime bricks stone timber concrete aggregates hydraulic non-hydraulic", desc: "Handwritten Building Material notes, starting with cement and its types." },
  { id: "fluid-mechanics", title: "Fluid Mechanics", pages: 85, tags: "fluid properties pressure buoyancy kinematics bernoulli pipes dimensional analysis vortex", desc: "Handwritten Fluid Mechanics notes for civil engineering exams." },
  { id: "highway-material", title: "Highway Material", pages: 16, tags: "highway aggregate bitumen tests marshall mix design cbr development nagpur plan", desc: "Highway development in India, aggregate and bitumen tests, bituminous mix design (Marshall)." },
  { id: "highway-transportation", title: "Highway Transportation", pages: 184, tags: "highway geometric design traffic signals intersections interchanges pavement design sight distance superelevation", desc: "Geometric design, traffic studies, signals, intersections, interchanges and pavement design." },
  { id: "hydraulic-machines", title: "Hydraulic Machines", pages: 11, tags: "turbines pelton francis kaplan pumps centrifugal reciprocating npsh cavitation specific speed draft tube", desc: "Power plant components, turbines, efficiencies, reciprocating and centrifugal pumps, NPSH." },
  { id: "hydrology", title: "Hydrology", pages: 72, tags: "hydrologic cycle water budget precipitation evaporation infiltration runoff rainfall", desc: "Hydrologic cycle, water budget, precipitation, evaporation, infiltration and runoff." },
  { id: "irrigation", title: "Irrigation", pages: 129, tags: "irrigation crop water requirement canals dams weirs duty delta cropping", desc: "Handwritten Irrigation Engineering notes, starting with the need and advantages of irrigation." },
  { id: "mathematics-formula-handbook", title: "Mathematics Formula Handbook", pages: 148, tags: "maths mathematics formula handbook functions binomial series integration permutation combination", desc: "Functions, binomial theorem, series, integration formulas, permutations and combinations." },
  { id: "mathematics-vol-1", title: "Mathematics Volume I", pages: 135, tags: "maths mathematics matrix matrices rank calculus taylor maclaurin partial derivatives limits", desc: "Matrices, calculus, Taylor and Maclaurin series and partial derivatives." },
  { id: "mathematics-vol-2", title: "Mathematics Volume II", pages: 211, tags: "maths mathematics integration beta gamma vector calculus stokes gauss differential equations numerical regula falsi", desc: "Integration, beta and gamma functions, vector calculus, differential equations and numerical methods." },
  { id: "open-channel-flow", title: "Open Channel Flow", pages: 35, tags: "gvf rvf hydraulic jump surges froude specific energy manning chezy flow profiles", desc: "Uniform flow, specific energy, gradually and rapidly varied flow, 12 flow profiles, hydraulic jump, surges." },
  { id: "pert-cpm", title: "PERT and CPM", pages: 15, tags: "pert cpm project management bar chart network critical path scheduling", desc: "Project management, bar charts and network methods: PERT and CPM." },
  { id: "plastic-analysis", title: "Plastic Analysis", pages: 9, tags: "plastic hinge shape factor collapse load mechanism upper lower bound theorem kinematic static", desc: "Plastic hinge, shape factor, load factor, collapse load theorems and methods." },
  { id: "prestressed-concrete", title: "Prestressed Concrete", pages: 36, tags: "pretensioning post tensioning losses deflection cable profile load balancing kern thrust line shear", desc: "Pre and post tensioning, load balancing, losses of prestress, deflection, shear, IS 456 notes." },
  { id: "rcc", title: "RCC (Reinforced Cement Concrete)", pages: 106, tags: "rcc reinforced concrete beams slabs columns footing limit state design", desc: "Handwritten RCC design notes for civil engineering exams." },
  { id: "soil-mechanics", title: "Soil Mechanics", pages: 78, tags: "soil geotechnical shear strength consolidation permeability compaction bearing capacity", desc: "Handwritten Soil Mechanics notes for civil engineering exams." },
  { id: "steel-structures", title: "Steel Structures", pages: 99, tags: "steel sections rolled isma islb angle channel connections bolts welds tension compression members", desc: "Rolled steel sections and design of steel structures." },
  { id: "strength-of-materials", title: "Strength of Materials", pages: 55, tags: "stress strain normal shear bending torsion deformation mohr circle beams columns", desc: "Stress and strain, normal and shear stresses, bending and torsion." },
  { id: "structural-analysis", title: "Structural Analysis", pages: 44, tags: "structural analysis beams trusses frames influence lines slope deflection moment distribution", desc: "Handwritten Structural Analysis notes for civil engineering exams." },
  { id: "surveying", title: "Surveying", pages: 70, tags: "surveying chain compass levelling theodolite contour scale maps plans", desc: "Objectives of surveying, scales, shape of the earth, plans and maps." }
];
const ICON = {
  "building-material": '<rect x="2" y="6" width="20" height="12"/><path d="M2 12h20M8 6v6M16 12v6"/>',
  "fluid-mechanics": '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  "highway-material": '<path d="M8 3L4 21M16 3l4 18M12 6v3M12 12v3M12 18v3"/>',
  "highway-transportation": '<path d="M2 13l2-5h16l2 5v5H2z"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/>',
  "hydraulic-machines": '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="9"/><path d="M12 10V3M14 12h7M12 14v7M10 12H3"/>',
  "hydrology": '<path d="M7 15a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  "irrigation": '<path d="M12 21V11M12 11C12 7 9 5 5 5c0 4 3 6 7 6zM12 13c0-3 2-5 6-5 0 4-2 6-6 5z"/>',
  "mathematics-formula-handbook": '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  "mathematics-vol-1": '<path d="M18 4H6l6 8-6 8h12"/>',
  "mathematics-vol-2": '<path d="M15 3c-3 0-3 3-3 5v8c0 2 0 5-3 5"/><path d="M7 12h10"/>',
  "open-channel-flow": '<path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0"/>',
  "pert-cpm": '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 11l10-4M7 13l10 4"/>',
  "plastic-analysis": '<path d="M2 17h20M4 17c3-10 13-10 16 0"/><circle cx="12" cy="9" r="1.5"/>',
  "prestressed-concrete": '<rect x="2" y="8" width="20" height="8"/><path d="M2 12c6 4 14 4 20 0"/>',
  "rcc": '<rect x="6" y="3" width="12" height="18"/><path d="M9 3v18M15 3v18"/>',
  "soil-mechanics": '<path d="M2 8l10-5 10 5-10 5zM2 13l10 5 10-5M2 17l10 5 10-5"/>',
  "steel-structures": '<path d="M5 4h14M5 20h14M12 4v16"/>',
  "strength-of-materials": '<rect x="7" y="9" width="10" height="6"/><path d="M2 12h5M17 12h5M4 10l-2 2 2 2M20 10l2 2-2 2"/>',
  "structural-analysis": '<path d="M2 18h20M2 18l5-9 5 9 5-9 5 9M7 9h10"/>',
  "surveying": '<circle cx="12" cy="6" r="3"/><path d="M12 9v4M12 13l-5 8M12 13l5 8M12 13v8"/>'
};
const MSG_ICON = { ok: '<path d="M5 12l5 5 9-10"/>', error: '<path d="M12 6v8M12 18v.5"/>', info: '<path d="M12 11v6M12 7v.5"/>' };
SUBJECTS.sort((a, b) => a.title.localeCompare(b.title));
const $ = s => document.querySelector(s), grid = $("#lib-grid"), count = $("#lib-count"), msg = $("#lib-msg"), status = $("#lib-status");
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const get = id => SUBJECTS.find(s => s.id === id);
let shown = SUBJECTS;

/* receipts: remembered in this browser so a paid download can be repeated for 24 hours */
const RK = "aaecpl_receipts";
const receipts = () => { try { return JSON.parse(localStorage.getItem(RK)) || {}; } catch (_) { return {}; } };
function saveReceipt(id, r) { try { const all = receipts(); all[id] = { o: r.razorpay_order_id, p: r.razorpay_payment_id, s: r.razorpay_signature, t: Date.now() }; localStorage.setItem(RK, JSON.stringify(all)); } catch (_) {} }
function freshReceipt(id) { const r = receipts()[id]; return r && Date.now() - r.t < RECEIPT_HOURS * 3600 * 1000 ? r : null; }

function render(list) {
  shown = list;
  count.textContent = list.length + (list.length === 1 ? " subject" : " subjects") + " | \u20B9" + PRICE + " each";
  grid.innerHTML = list.length ? list.map(s => `<article class="lib-card"><div class="lib-thumb"><img src="images/notes/${s.id}.jpg" alt="First page of ${esc(s.title)} notes" loading="lazy" width="420" height="175"><span class="lib-pg">${s.pages} pages</span><span class="lib-badge"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[s.id]}</svg></span></div>
  <div class="lib-body"><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><div class="actions"><a class="btn btn-ghost-dark btn-small" href="notes/previews/${s.id}-preview.pdf" target="_blank" rel="noopener">Free preview (5 pages)</a>${freshReceipt(s.id) ? `<button class="btn btn-small" data-redl="${s.id}">Download again (paid)</button>` : `<button class="btn btn-small" data-pay="${s.id}">Pay &#8377;${PRICE} and download</button>`}</div></div></article>`).join("")
    : `<div class="lib-empty">No notes match "${esc($("#lib-q").value)}". Try a subject like "soil" or a topic like "turbine".</div>`;
}
$("#lib-q").addEventListener("input", () => { const t = $("#lib-q").value.trim().toLowerCase(); render(SUBJECTS.filter(s => (s.title + " " + s.tags + " " + s.desc).toLowerCase().includes(t))); });

/* messages */
function message(kind, title, text, extraHtml) {
  $("#msg-ic").className = "msg-ic " + kind; $("#msg-ic").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${MSG_ICON[kind]}</svg>`;
  $("#msg-t").textContent = title; $("#msg-p").textContent = text;
  $("#msg-actions").innerHTML = (extraHtml || "") + `<button class="btn btn-ghost-dark" data-close type="button">Close</button>`;
  if (!msg.open) msg.showModal();
}
const setStatus = t => { status.textContent = t || ""; };
function busy(btn, on, label) { if (!btn) return; btn.disabled = on; if (on) { btn.dataset.l = btn.textContent; btn.textContent = label || "Please wait..."; } else if (btn.dataset.l) { btn.textContent = btn.dataset.l; } }

/* backend calls */
async function api(path, body) {
  let r; try { r = await fetch(API_BASE + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); }
  catch (_) { throw new Error("Cannot reach the payment server. Please check your internet connection and try again."); }
  let j = {}; try { j = await r.json(); } catch (_) {}
  if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
  return j;
}
function startDownload(url) { const a = document.createElement("a"); a.href = url; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
const helpLink = pid => `<a class="btn btn-ghost-dark" href="${WHATSAPP}?text=${encodeURIComponent("Hi, I need help with my notes payment." + (pid ? " Payment ID: " + pid : ""))}" target="_blank" rel="noopener">WhatsApp us</a>`;

async function confirmAndDownload(s, proof, fromReceipt) {
  const v = await api("/api/verify-payment", { razorpay_order_id: proof.razorpay_order_id, razorpay_payment_id: proof.razorpay_payment_id, razorpay_signature: proof.razorpay_signature, subjectId: s.id });
  if (!v.success) throw new Error(v.error || "Payment could not be verified.");
  if (!fromReceipt) saveReceipt(s.id, proof);
  render(shown); startDownload(v.downloadUrl);
  message("ok", fromReceipt ? "Your download is starting" : "Payment successful", (fromReceipt ? "" : "Thank you! ") + "Your download of " + s.title + " is starting. If nothing happens, use the button below (it works for 5 minutes).", `<a class="btn" href="${esc(v.downloadUrl)}" rel="noopener">Download PDF</a>`);
}

async function pay(s, btn) {
  if (!API_BASE) { message("info", "Online payment is being set up", "This PDF will be available to buy here very soon. For now, please contact us on WhatsApp and we will help you.", helpLink()); return; }
  if (typeof Razorpay === "undefined") { message("error", "Payment window could not load", "Please check your internet connection, refresh this page and try again."); return; }
  busy(btn, true, "Opening payment...");
  let failed = "", paid = false;
  try {
    const o = await api("/api/create-order", { subjectId: s.id });
    const rz = new Razorpay({
      key: o.key_id, amount: o.amount, currency: o.currency, order_id: o.order_id,
      name: "Anjaneya Engineering Consultants", description: s.title + " notes (PDF)", theme: { color: "#00adef" },
      handler: async resp => {
        paid = true; busy(btn, true, "Confirming payment...");
        try { await confirmAndDownload(s, resp, false); }
        catch (e) { message("error", "We could not confirm your payment", e.message.replace(/[.!?]*$/, ".") + " If money was deducted, do not pay again. WhatsApp us with this payment ID: " + resp.razorpay_payment_id, helpLink(resp.razorpay_payment_id)); }
        finally { busy(btn, false); }
      },
      modal: { ondismiss: () => { if (paid) return; busy(btn, false); if (failed) message("error", "Payment failed", failed + " You have not been charged for a failed payment. Please try again."); else setStatus("Payment cancelled. You have not been charged."); } }
    });
    rz.on("payment.failed", r => { failed = (r && r.error && r.error.description) || "The payment did not go through."; setStatus(failed); });
    setStatus(""); rz.open();
  } catch (e) { busy(btn, false); message("error", "Could not start the payment", e.message); }
}

grid.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.pay) pay(get(b.dataset.pay), b);
  if (b.dataset.redl) {
    const s = get(b.dataset.redl), r = freshReceipt(s.id); if (!r) { render(shown); return; }
    busy(b, true, "Preparing download...");
    confirmAndDownload(s, { razorpay_order_id: r.o, razorpay_payment_id: r.p, razorpay_signature: r.s }, true)
      .catch(err => { message("error", "Could not start your download", err.message, helpLink(r.p)); })
      .finally(() => busy(b, false));
  }
});
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());
msg.addEventListener("click", e => { if (e.target === msg) msg.close(); else if (e.target.closest("[data-close]")) msg.close(); });
render(SUBJECTS);
