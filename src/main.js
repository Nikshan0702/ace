// Mobile menu
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
}

// Conversion tracking (only sends when Google Analytics is configured).
const track = (name, params = {}) => { if (typeof window.gtag === "function") window.gtag("event", name, params); };
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="tel:"]');
  if (a) track("phone_call_click", { phone_number: a.getAttribute("href").slice(4), link_location: a.dataset.loc || "page" });
});

// Quote forms: send to the Lead OS capture endpoint when one is configured,
// otherwise show a demo confirmation so the page still works in a preview.
document.querySelectorAll("form[data-quote]").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = form.querySelector(".form-msg");
    const submit = form.querySelector("button[type=submit]");
    const show = (cls, text) => { msg.className = `form-msg ${cls}`; msg.textContent = text; };
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || (!data.phone && !data.email)) return show("err", "Please add your name and a phone number or email.");
    const params = new URLSearchParams(location.search);
    data.source = params.get("src") || form.dataset.source || "Website";
    const extra = [data.suburb && `Suburb: ${data.suburb}`, data.openings && `Windows/doors: ${data.openings}`].filter(Boolean).join(". ");
    data.message = [extra, data.message].filter(Boolean).join(". ").trim();
    data.country = "Australia";
    submit.disabled = true;
    const label = submit.textContent;
    submit.textContent = "Sending…";
    try {
      const endpoint = form.dataset.endpoint;
      if (endpoint) {
        const res = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not send");
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      form.reset();
      show("ok", "Thanks! We've received your request and will call you shortly.");
      track("generate_lead", { form_location: form.dataset.source || "Website", service: data.service || "" });
    } catch (err) {
      show("err", `${err.message}. Please call us on 1300 025 111.`);
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
});

const y = document.getElementById("year");
if (y) y.textContent = String(new Date().getFullYear());
