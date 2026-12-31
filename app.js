const $ = (s) => document.querySelector(s);
let plan = null, invite = "";

async function api(url, body) {
  const res = await fetch(url, body && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Request failed"), { status: res.status });
  return data;
}
const show = (m) => { $("#msg").textContent = m || ""; $("#msg").hidden = !m; };
const line = (parent, text, cls = "") => {
  const el = document.createElement("div");
  el.textContent = text; el.dir = "auto"; el.className = cls;
  parent.append(el);
};
const setInvite = () => ($("#invite").href = `${invite}&guild_id=${$("#guild").value}&disable_guild_select=true`);
const step = (n) => document.querySelectorAll("#steps li").forEach((li, i) => li.classList.toggle("on", i <= n));
const discard = () => { plan = null; $("#preview").hidden = true; step(0); };
for (const chip of document.querySelectorAll(".chips button")) chip.onclick = () => { $("#prompt").value = chip.textContent; $("#prompt").focus(); };

async function start() {
  try {
    const me = await api("/api/me");
    invite = me.invite;
    $("#welcome").hidden = true;
    $("#panel").hidden = $("#logout").hidden = false;
    $("#hello").textContent = `أهلاً ${me.name}`;
    $("#guild").replaceChildren(...me.guilds.map((g) => new Option(g.name, g.id)));
    if (!me.guilds.length) show("ما عندكش سيرفر أنت مديره. أنشئ سيرفر من تطبيق Discord ثم حدّث الصفحة.");
    setInvite();
    step(0);
  } catch (e) {
    if (e.status === 404) show("ملف api/index.mjs غير منشور في Vercel. افتح /health للتأكد.");
    else if (e.status !== 401) show(e.message);
  }
}

$("#guild").onchange = () => { setInvite(); discard(); };
$("#logout").onclick = async () => { await api("/api/logout", {}); location.reload(); };

$("#design").onclick = async () => {
  const btn = $("#design");
  btn.disabled = true; show("الذكاء الاصطناعي يصمّم…"); discard();
  try {
    const result = await api("/api/design", { guildId: $("#guild").value, prompt: $("#prompt").value });
    if (result.guildId !== $("#guild").value) return show("");
    plan = result;
    const tree = $("#tree");
    tree.replaceChildren();
    $("#summary").textContent = plan.summary;
    for (const r of plan.roles) line(tree, `● ${r.name}${r.permissions.length ? " — " + r.permissions.join(", ") : ""}`);
    for (const c of plan.categories) {
      line(tree, `${c.name}${c.staffOnly ? " 🔒" : ""}`, "cat");
      for (const h of c.channels) {
        line(tree, `${h.voice ? "🔊" : "#"} ${h.name}${h.readOnly ? " (للقراءة)" : ""}`, "ch");
        if (h.message) line(tree, h.message, "note");
      }
    }
    $("#preview").hidden = false;
    step(1);
    $("#preview").scrollIntoView({ behavior: "smooth" });
    show("");
  } catch (e) { show(e.message); }
  finally { btn.disabled = false; }
};

$("#apply").onclick = async () => {
  if (!plan) return;
  $("#apply").disabled = true;
  $("#report").hidden = false; $("#log").replaceChildren(); $("#state").textContent = "جارٍ التنفيذ… لا تغلق الصفحة"; step(2); show("");
  try { report(await api("/api/apply", { planId: plan.id })); $("#preview").hidden = true; plan = null; }
  catch (e) { $("#state").textContent = "لم يكتمل. اضغط التنفيذ مرة أخرى"; show(e.message); }
  $("#apply").disabled = false;
};

function report(job) {
  $("#log").replaceChildren();
  for (const l of job.log) line($("#log"), `${l.ok ? "✓" : "✗"} ${l.label}`, l.ok ? "ok" : "bad");
  $("#state").textContent = job.log.some((l) => !l.ok) ? "انتهى مع أخطاء" : "تم ✅";
}

start();
