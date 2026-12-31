/* قراءة متغيرات اللوحة من غير eval (سياسة CSP في admin.html بتمنعه): سكربت صغير جوه الإطار نفسه */
window.smDemoEv = function (w, x) { var d = w.document, s = d.createElement("script"); w.__dv = undefined; s.textContent = "window.__dv=(" + x + ")"; d.head.appendChild(s); s.remove(); var v = w.__dv; try { delete w.__dv; } catch (e) {} return v; };
(function () {
var NOW = Date.now(), H = 36e5, D = 864e5;
var iso = function (t) { return new Date(t).toISOString(); };
var uid = function (n) { return "00000000-0000-4000-8000-" + String(n).padStart(12, "0"); };
var ROLE = (function () { try { return sessionStorage.getItem("demoRole") || "owner"; } catch (e) { return "owner"; } })();
var ME_ID = { owner: uid(1), partner: uid(4), admin: uid(2) }[ROLE] || uid(1);
function install(w) {
var U = smDemoEv(w, "U");
var T = {};
var seq = 1000;
var CATIMG = { "العناية بالشعر": "img-hair-1aaf64dd.jpg", "العطور": "img-perfume-0f4e1be5.jpg", "العناية بالبشرة": "img-skin-6c957d79.jpg", "العناية بالجسم": "img-body-3bc69df6.jpg", "الإكسسوارات": "img-accessories-d17885e6.jpg" };
var SEED = smDemoEv(w, "SEED");
T.products = SEED.map(function (x, i) {
return { id: x.id, name: x.name, category: x.category, sub_category: x.sub, price: x.price, description: x.desc, image: "assets/" + (CATIMG[x.category] || CATIMG["العناية بالشعر"]), fallback: "", is_men: !!x.men, created_at: iso(NOW - (30 - i) * D), stock: [null, 12, 3, 0, 25][x.id % 5], published: true, name_en: "", description_en: "" };
});
var A = function (id, un, nm, role, perms, extra) { return Object.assign({ user_id: uid(id), username: un, name: nm, role: role, perms: perms, salary: 0, active: true, created_at: iso(NOW - 60 * D), avatar: null, last_seen: iso(NOW - 20e3), salary_paused: false, pause_reason: null, paused_at: null, is_partner: false, deleted_at: null, sticker_int: false, sticker_ext: false, ai_improve: true, suspended_until: null, deleted_by: null, phone: null, phone2: null, cust_signup_open: false }, extra || {}); };
T.admins = [
A(1, "owner", "المالك", "owner", []),
A(2, "mona", "منى", "admin", ["orders", "customers", "requests", "overview", "chat"], { salary: 4000 }),
A(3, "ali", "علي", "admin", ["products", "overview"], { salary: 3500, active: false, suspended_until: iso(NOW + 3 * D), last_seen: null }),
A(4, "nadin", "نادين (شريك)", "admin", ["orders", "customers", "products", "requests", "overview", "chat", "trash_restore", "trash_purge"], { is_partner: true })
];
var cs = [["منى أحمد", "01012345678", "القاهرة"], ["سارة علي", "01123456789", "الجيزة"], ["هدى محمود", "01234567890", "الإسكندرية"], ["نورهان سعيد", "01555555555", "المنصورة"], ["ياسمين خالد", "01099998888", "طنطا"]];
var off = [0, 0, 1, 2, 3, 5, 8, 12, 20, 26, 31, 36], sts = ["new", "new", "processing", "completed", "shipped", "completed", "cancelled", "completed", "returned", "completed", "completed", "completed"];
T.orders = off.map(function (d, i) {
var c = cs[i % 5], its = [0, 1].map(function (k) { var p = T.products[(i * 3 + k * 5) % T.products.length]; return { id: p.id, name: p.name, qty: 1 + (i + k) % 2, price: p.price }; });
var st = its.reduce(function (s, x) { return s + x.qty * x.price; }, 0);
return { id: i + 1, code: "SM-" + (1000 + i * 371 % 9000), created_at: iso(NOW - d * D - i * 3e6), name: c[0], phone: c[1], whatsapp: c[1], city: c[2], address: "شارع الجمهورية، " + c[2], items: its, subtotal: st, shipping: 0, total: st, pay_method: "cod", status: sts[i], cancel_reason: sts[i] === "cancelled" ? "غيّر رأيه" : sts[i] === "returned" ? "عنوان خاطئ" : "", restocked: false, discount: 0, discount_pct: 0, pay_now: 0, pay_rest: st };
});
T.customers = cs.map(function (c, i) { return { id: i + 1, phone: c[1], name: c[0], whatsapp: c[1], city: c[2], address: "", source: "site", created_at: iso(NOW - (i * 6 + 2) * D), gender: "f", email: null, photo: null }; });
T.customer_flags = [];
T.product_requests = [
{ id: 1, created_at: iso(NOW - 2 * D), name: "سيروم فيتامين C 30ml", description: "تركيز 15%", category: "العناية بالبشرة", notes: "للبشرة الدهنية", customer_name: "منى أحمد", phone: "01012345678", image_url: "", status: "new" },
{ id: 2, created_at: iso(NOW - 6 * D), name: "كريم أساس مات", description: "", category: "", notes: "", customer_name: "هدى محمود", phone: "01234567890", image_url: "", status: "review" }
];
T.site_categories = []; T.blocked_attempts = []; T.deleted_customers = []; T.admin_reviews = [];
T.admin_payments = [{ id: 1, user_id: uid(2), amount: 2000, month: iso(NOW).slice(0, 7), note: "سلفة", paid_at: iso(NOW - 5 * D), type: "advance", kind: "advance" }];
var delRow = Object.assign({}, T.products[3]);
var L = function (u, nm, a, d, ago, extra) { return Object.assign({ id: ++seq, user_id: uid(u), admin_name: nm, action: a, detail: d, created_at: iso(NOW - ago), undo: null, undone: false, meta: null, trashed_at: null, trashed_by: null, purged_at: null }, extra || {}); };
T.admin_log = [
L(1, "المالك", "تسجيل دخول", "", 10 * 6e4),
L(2, "منى", "تغيير حالة طلب", "SM-1371 ← جاري التجهيز", 25 * 6e4),
L(2, "منى", "تحويل محادثة", "سارة علي (01123456789) ← منى", 50 * 6e4),
L(4, "نادين (شريك)", "تعديل منتج", T.products[1].name + " — السعر 110 ← 120", 2 * H),
L(1, "المالك", "إنشاء خصم", "خصم 15% لعملاء الشعر", 3 * H),
L(3, "علي", "حذف منتج", delRow.name, 5 * H, { undo: { k: "ins", t: "products", rows: [delRow] } }),
L(1, "المالك", "توزيع المحادثات تلقائياً", "تشغيل", 6 * H),
L(2, "منى", "محادثة جديدة موزّعة تلقائياً", "هدى محمود", 7 * H),
L(4, "نادين (شريك)", "طلب حذف نهائي", "منتج محذوف — بانتظار موافقتك", 8 * H),
L(1, "المالك", "تسجيل خروج", "مدة الجلسة 42 د", 20 * H)
];
T.admin_attendance = []; T.admin_breaks = []; T.admin_sessions = [];
[2, 3].forEach(function (u) { for (var d = 0; d < 6; d++) { var nm = u === 2 ? "منى" : "علي", day = NOW - d * D; T.admin_attendance.push({ id: ++seq, user_id: uid(u), name: nm, kind: "in", at: iso(day - 8 * H), late_min: d % 3 === 0 ? 12 : 0, outside_shift: false, auto_closed: false, early_min: 0, note: null }, { id: ++seq, user_id: uid(u), name: nm, kind: "out", at: iso(day - 1 * H), late_min: 0, outside_shift: false, auto_closed: false, early_min: 0, note: null }); } });
T.admin_shifts = [{ user_id: uid(2), start_time: "10:00:00", end_time: "18:00:00", days: [0, 1, 2, 3, 4], updated_at: iso(NOW), breaks: null }, { user_id: uid(3), start_time: "12:00:00", end_time: "20:00:00", days: [0, 1, 2, 3, 4], updated_at: iso(NOW), breaks: null }];
T.daily_reports = [0, 1, 2, 3].map(function (d) { var dt = new Date(NOW - d * D).toISOString().slice(0, 10); return { day: dt, created_at: iso(NOW - d * D), body: "تقرير يوم " + dt + "\nطلبات جديدة: " + (4 - d) + "\nمبيعات اليوم: " + (660 + d * 120) + " ج\nطلبات ملغية: " + (d % 2) + "\nالحضور: منى حضرت 10:05، علي حضر 12:00" }; });
T.auto_discounts = [
{ id: 1, title: "خصم 15% على العناية بالشعر", percent: 15, phone: null, min_subtotal: 200, starts_at: iso(NOW - 2 * D), ends_at: iso(NOW + 12 * D), active: true, created_at: iso(NOW - 2 * D), image: "", details: "عرض الأسبوعين", source: "admin", orders_left: null },
{ id: 2, title: "VIP: خصم 10% لسارة علي", percent: 10, phone: "01123456789", min_subtotal: 0, starts_at: iso(NOW - 10 * D), ends_at: iso(NOW + 30 * D), active: true, created_at: iso(NOW - 10 * D), image: "", details: "", source: "customer", orders_left: 3 }
];
T.sm_vip = [{ phone: "01123456789", since: iso(NOW - 10 * D), by_user: uid(1), pct: 10, free_ship: true, ends_at: iso(NOW + 30 * D) }];
T.customer_perks = [{ phone: "01123456789", free_ship: true, updated_by: uid(1), updated_at: iso(NOW), ship_left: 3, ship_until: null }];
var SET = {
autoreply: { on: true, first: "أهلاً {اسم_العميل} في SKIN MASH 🌸 وصلتنا رسالتك وهنرد عليك في أقرب وقت 💬", order: "تم استلام طلبك {رقم_الطلب} ✅ الإجمالي {الإجمالي}. هنتواصل معاك لتأكيد الطلب 📦", inquiry: "أهلاً {اسم_العميل} 🌷 فريقنا هيرد عليك حالاً.", off: "إحنا خارج مواعيد العمل دلوقتي 🌙 هنرد عليك أول ما نبدأ يوم جديد." },
payment: { instapay: "demo@instapay", wallet: "01000000000" },
hours: { from: "10:00", to: "22:00", days: [true, true, true, true, true, true, true] },
req_tpl: {}, templates: {}, templates_public: {}, vip: { pct: 10, free_ship: true }
};
var P = {}; T.admins.forEach(function (a) { P[a.user_id] = a; });
var rid = 0, mid = 0;
var RM = [], MS = {};
function room(o) { var r = Object.assign({ id: "10000000-0000-4000-8000-" + String(++rid).padStart(12, "0"), kind: "cust", name: null, last_at: iso(NOW), req: null, tags: [], cust_id: null, cust_name: null, cust_phone: null, members: [], deleted_at: null, assigned_to: null, unread: {} }, o); RM.push(r); MS[r.id] = []; return r; }
function msg(r, sender, body, kind, ago, extra) { var m = Object.assign({ id: ++mid, sender_id: sender, body: body, img: null, kind: kind || "text", order_code: null, cid: null, created_at: iso(NOW - (ago || 0)), deleted: false }, extra || {}); MS[r.id].push(m); r.last_at = m.created_at; return m; }
var OWN = uid(1), MONA = uid(2), NAD = uid(4);
var c1 = room({ cust_id: uid(101), cust_name: "منى أحمد", cust_phone: "01012345678", members: [OWN, MONA, NAD], assigned_to: MONA });
msg(c1, uid(101), "السلام عليكم، عايزة أسأل عن سيروم فيتامين C", "text", 55 * 6e4);
msg(c1, OWN, "أهلاً منى في SKIN MASH 🌸 وصلتنا رسالتك وهنرد عليك في أقرب وقت 💬", "auto", 55 * 6e4 - 2e3, { cid: "auto-first" });
msg(c1, MONA, "أهلاً بيكي! السيروم موجود بتركيز 15% وسعره 220 جنيه 💛", "text", 48 * 6e4);
msg(c1, uid(101), "تمام، ممكن أطلبه؟", "text", 10 * 6e4);
var c2 = room({ cust_id: uid(102), cust_name: "سارة علي", cust_phone: "01123456789", members: [OWN, MONA, NAD], assigned_to: MONA, tags: ["follow"] });
msg(c2, uid(102), "تفاصيل الطلب", "order", 3 * H, { order_code: "SM-1371", body: "طلب جديد SM-1371" });
msg(c2, OWN, "تم استلام طلبك SM-1371 ✅ هنتواصل معاك لتأكيد الطلب 📦", "auto", 3 * H - 2e3, { order_code: "SM-1371" });
msg(c2, MONA, "تم تأكيد طلبك ✨ هيتشحن بكرة", "text", 2 * H);
var c3 = room({ cust_id: uid(103), cust_name: "نورهان سعيد", cust_phone: "01555555555", members: [OWN, NAD], req: "open" });
msg(c3, uid(103), "🛍️ طلب منتج\n• المنتج: كريم أساس مات\n• المواصفات: درجة بيج", "text", 20 * 6e4, { cid: "req-demo1" });
msg(c3, OWN, "أهلاً نورهان 🌸✨ وصلنا طلبك للمنتج وفريقنا بيدوّر عليه دلوقتي 🔍", "auto", 20 * 6e4 - 2e3, { cid: "auto-req" });
var dm = room({ kind: "dm", members: [OWN, MONA] }); msg(dm, MONA, "صباح الخير، في طلبين جداد محتاجين تأكيد", "text", 4 * H); msg(dm, OWN, "تمام، خديهم وأنا هراجع الشحن", "text", 4 * H - 6e4);
var gr = room({ kind: "group", name: "فريق المتجر", members: [OWN, MONA, NAD] }); msg(gr, NAD, "الشحنة الجديدة وصلت 📦", "text", 6 * H);
var readAt = {};
function unreadFor(r, me) { var lr = (readAt[r.id + "|" + me]) || 0; return MS[r.id].filter(function (m) { return m.sender_id !== me && !m.deleted && new Date(m.created_at).getTime() > lr; }).length; }
readAt[c1.id + "|" + OWN] = NOW - 2 * H; readAt[c2.id + "|" + OWN] = NOW; readAt[c3.id + "|" + OWN] = NOW - 2 * H; readAt[dm.id + "|" + OWN] = NOW; readAt[gr.id + "|" + OWN] = NOW;
var AUTO = { on: true };
var PURGE = [{ id: 1, kind: "prod", ref: String(T.admin_log[5].id), label: "حذف منتج " + delRow.name, requested_by: NAD, requested_name: "نادين (شريك)", status: "pending", created_at: iso(NOW - 8 * H) }];
var REPORTS = [{ id: 1, kind: "customer", subject_id: uid(103), status: "open", severity: "normal", reason: "لفظ مسيء في الشات", created_at: iso(NOW - 4 * H) }];
var WORDS = [{ word: "كلمة1", exact: false }];
var me = function () { return P[ME_ID]; };
var isOwner = function () { return me().role === "owner"; };
function overview() {
var meId = ME_ID;
return RM.filter(function (r) { return !r.deleted_at && (isOwner() || r.members.indexOf(meId) >= 0); }).map(function (r) {
var ms = MS[r.id], l = ms[ms.length - 1];
return { id: r.id, kind: r.kind, name: r.name, last_at: r.last_at, req: r.req, tags: r.tags, cust_id: r.cust_id, cust_name: r.cust_name, cust_phone: r.cust_phone, members: r.members,
last: l ? { id: l.id, body: l.body, img: l.img, kind: l.kind, sender_id: l.sender_id, created_at: l.created_at, deleted: l.deleted } : null,
ord: r.kind === "cust" ? (function () { var o = T.orders.filter(function (x) { return x.phone === r.cust_phone; })[0]; return o ? { code: o.code, status: o.status } : null; })() : null,
unread: unreadFor(r, meId) };
}).sort(function (a, b) { return a.last_at < b.last_at ? 1 : -1; });
}
function setOrderStatus(code, st) { T.orders.forEach(function (o) { if (o.code === code || o.id === code) o.status = st; }); }
function simulateNewCustomer() {
var r = room({ cust_id: uid(104), cust_name: "ياسمين خالد", cust_phone: "01099998888", members: [OWN, NAD] });
msg(r, uid(104), "مساء الخير، عايزة أعرف مواعيد الشحن", "text", 0);
setTimeout(function () {
if (!AUTO.on) return;
msg(r, OWN, "أهلاً ياسمين 🌷 فريقنا هيرد عليك حالاً.", "auto", 0, { cid: "auto-inquiry" });
var pick = MONA; r.assigned_to = pick; r.members = [OWN, NAD, pick];
T.admin_log.unshift(L(2, "منى", "محادثة جديدة موزّعة تلقائياً", "ياسمين خالد", 0));
try { smDemoEv(w, "chRooms()"); } catch (e) { }
try { smDemoEv(w, 'toast("وصلت محادثة جديدة ورد عليها النظام تلقائي ✅")'); } catch (e) { }
}, 2500);
try { smDemoEv(w, "chRooms()"); } catch (e) { }
}
setTimeout(simulateNewCustomer, 30000);
w.__demoSimulate = simulateNewCustomer;
function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
function match(row, key, spec) {
var neg = false, op, val, v = row[key];
if (spec.indexOf("not.") === 0) { neg = true; spec = spec.slice(4); }
var i = spec.indexOf("."); op = spec.slice(0, i); val = spec.slice(i + 1);
var r;
if (op === "eq") r = String(v) === val || (v === true && val === "true") || (v === false && val === "false");
else if (op === "neq") r = String(v) !== val;
else if (op === "gt") r = v != null && String(v) > val; else if (op === "gte") r = v != null && String(v) >= val;
else if (op === "lt") r = v != null && String(v) < val; else if (op === "lte") r = v != null && String(v) <= val;
else if (op === "like" || op === "ilike") { var re = new RegExp("^" + val.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$", "i"); r = re.test(String(v == null ? "" : v)); }
else if (op === "in") { var arr = val.replace(/^\(|\)$/g, "").split(",").map(function (s) { return s.replace(/^"|"$/g, ""); }); r = arr.indexOf(String(v)) >= 0; }
else if (op === "is") r = (val === "null" ? v == null : val === "true" ? v === true : val === "false" ? v === false : false);
else r = true;
return neg ? !r : r;
}
function rest(table, method, qs, body, headers) {
if (!T[table]) T[table] = [];
var rows = T[table], params = new URLSearchParams(qs || "");
var filt = function (rr) { var o = rr; params.forEach(function (val, key) { if (["select", "order", "limit", "offset", "on_conflict", "columns", "or", "and"].indexOf(key) >= 0) return; o = o.filter(function (row) { return match(row, key, val); }); }); return o; };
if (method === "GET") {
var out = filt(rows).slice(), ord = params.get("order");
if (ord) { var parts = ord.split(",").map(function (p) { var s = p.split("."); return { k: s[0], d: s[1] === "desc" ? -1 : 1 }; }); out.sort(function (a, b) { for (var i = 0; i < parts.length; i++) { var c = cmp(a[parts[i].k], b[parts[i].k]); if (c) return c * parts[i].d; } return 0; }); }
var lim = +params.get("limit"); if (lim) out = out.slice(0, lim);
return { s: 200, b: JSON.parse(JSON.stringify(out)) };
}
var pref = (headers.Prefer || headers.prefer || ""), ret = /return=representation/.test(pref);
if (method === "POST") {
var arr = Array.isArray(body) ? body : [body], res = [], oc = params.get("on_conflict");
arr.forEach(function (n) {
n = Object.assign({}, n);
if (oc) { var ks = oc.split(","), ex = rows.filter(function (r) { return ks.every(function (k) { return String(r[k]) === String(n[k]); }); })[0]; if (ex) { Object.assign(ex, n); res.push(ex); return; } }
if (n.id == null && (table !== "customer_flags" && table !== "admin_shifts" && table !== "sm_vip" && table !== "customer_perks" && table !== "daily_reports")) n.id = ++seq;
if (!n.created_at && table !== "daily_reports") n.created_at = iso(Date.now());
rows.push(n); res.push(n);
});
return ret ? { s: 201, b: res } : { s: 204 };
}
if (method === "PATCH") { var m = filt(rows); m.forEach(function (r) { Object.assign(r, body); }); return ret ? { s: 200, b: m } : { s: 204 }; }
if (method === "DELETE") { var del = filt(rows); T[table] = rows.filter(function (r) { return del.indexOf(r) < 0; }); return { s: 204 }; }
return { s: 204 };
}
var RPC = {
get_store_settings: function () { return SET; },
set_store_setting: function (a) { SET[a.p_key] = a.p_value; return null; },
admin_login_email: function () { return "owner@demo.local"; },
chat_me: function () { return { ok: true, owner: isOwner() }; },
chat_mon_can: function () { return isOwner(); }, chat_trash_can: function () { return isOwner() || !!me().is_partner; },
chat_people: function () { return T.admins.filter(function (a) { return a.active && !a.deleted_at; }).map(function (a) { return { user_id: a.user_id, name: a.name, username: a.username, avatar: a.avatar, last_seen: a.last_seen, role: a.role, active: a.active, is_partner: a.is_partner, has_access: true }; }); },
sm_deleted_admins: function () { return []; },
chat_overview: overview,
chat_messages_get: function (a) { var ms = MS[a.p_room] || []; var out = ms.filter(function (m) { return (!a.p_after || m.id > a.p_after) && (!a.p_before || m.id < a.p_before); }); if (!a.p_after) out = out.slice(-(a.p_limit || 30)); var reads = {}; reads[ME_ID] = iso(NOW); return { msgs: out, reads: reads }; },
chat_mark_read: function (a) { readAt[a.p_room + "|" + ME_ID] = Date.now(); return null; },
chat_send: function (a) { var r = RM.filter(function (x) { return x.id === a.p_room; })[0]; if (r) msg(r, ME_ID, a.p_body, "text", 0, { cid: a.p_cid }); return null; },
chat_cust_reply: function (a) { return RPC.chat_send(a); },
chat_send_media: function (a) { var r = RM.filter(function (x) { return x.id === a.p_room; })[0]; if (r) msg(r, ME_ID, a.p_body || "", "text", 0, { img: a.p_img, cid: a.p_cid }); return null; },
chat_note_get: function () { return { body: "" }; }, chat_note_set: function () { return null; },
chat_cust_orders: function (a) { var r = RM.filter(function (x) { return x.id === a.p_room; })[0]; return r ? T.orders.filter(function (o) { return o.phone === r.cust_phone; }).map(function (o) { return { id: o.id, code: o.code, status: o.status }; }) : []; },
chat_auto_get: function () { return { on: AUTO.on }; },
chat_auto_set: function (a) { AUTO.on = !!a.p_on; T.admin_log.unshift(L(1, "المالك", "توزيع المحادثات تلقائياً", AUTO.on ? "تشغيل" : "إيقاف", 0)); return { ok: true, on: AUTO.on }; },
chat_access_list: function () { return T.admins.filter(function (a) { return a.role !== "owner"; }).map(function (a) { return { user_id: a.user_id, name: a.name, username: a.username, avatar: a.avatar, is_partner: a.is_partner, has_access: true, support: a.user_id !== NAD }; }); },
chat_transfer_info: function () { return { can: isOwner() || !!me().is_partner, admins: T.admins.filter(function (a) { return a.role !== "owner" && a.active; }).map(function (a) { return { user_id: a.user_id, name: a.name, username: a.username, avatar: a.avatar }; }) }; },
chat_transfer_room: function (a) { var r = RM.filter(function (x) { return x.id === a.p_room; })[0]; if (r) { r.assigned_to = a.p_user; r.members = [OWN, NAD, a.p_user]; T.admin_log.unshift(L(2, me().name, "تحويل محادثة", (r.cust_name || "") + " ← " + P[a.p_user].name, 0)); } return null; },
chat_start_dm: function (a) { var ex = RM.filter(function (r) { return r.kind === "dm" && r.members.indexOf(a.p_user) >= 0 && r.members.indexOf(ME_ID) >= 0; })[0]; return (ex || room({ kind: "dm", members: [ME_ID, a.p_user] })).id; },
chat_create_group: function (a) { return room({ kind: "group", name: a.p_name || "مجموعة", members: [ME_ID].concat(a.p_members || []) }).id; },
chat_delete_room: function (a) { RM.forEach(function (r) { if (r.id === a.p_room) r.deleted_at = iso(Date.now()); }); return null; },
chat_delete_msg: function (a) { Object.keys(MS).forEach(function (k) { MS[k].forEach(function (m) { if (m.id === a.p_id) m.deleted = true; }); }); return null; },
chat_hide_msg: function () { return null; },
chat_set_tags: function (a) { RM.forEach(function (r) { if (r.id === a.p_room) r.tags = a.p_tags; }); return { ok: true, tags: a.p_tags }; },
chat_set_customer_block: function () { return null; }, chat_blocked_list: function () { return []; }, chat_block_info: function () { return { can: true }; },
chat_cust_photos: function () { return []; }, chat_perms_list: function () { return []; }, chat_xfer_perms_list: function () { return []; }, chat_purge_perms_list: function () { return []; },
chat_purge_info: function () { return { can: isOwner() || !!me().is_partner }; }, chat_mon_admins: function () { return []; }, chat_mon_grants_list: function () { return []; },
chat_trash_grants_list: function () { return []; }, chat_trash_admins: function () { return []; }, chat_trash: function () { return []; }, chat_trash_by: function () { return []; },
chat_grp_rooms: function () { return []; }, chat_grp_grants_list: function () { return []; }, chat_deleted_msgs: function () { return []; },
chat_forward_to_room: function () { return null; }, chat_forward_msg: function () { return null; },
sm_prof_mine: function () { return { locked: false, items: [] }; }, sm_prof_room_notice: function () { return []; },
sm_prof_words_get: function () { return WORDS; }, sm_prof_words_set: function (a) { WORDS = a.p_words || []; return null; },
sm_reports_open_count: function () { return { open: REPORTS.filter(function (r) { return r.status === "open"; }).length, emergency: 0 }; },
sm_reports_list: function () { return REPORTS; }, sm_report_close: function (a) { REPORTS.forEach(function (r) { if (r.id === a.p_id) r.status = "closed"; }); return null; },
purge_req_list: function () { return isOwner() ? PURGE.filter(function (p) { return p.status === "pending"; }) : PURGE.filter(function (p) { return p.requested_by === ME_ID; }); },
purge_req_decide: function (a) { PURGE.forEach(function (p) { if (p.id === a.p_id) { p.status = a.p_approve ? "approved" : "rejected"; T.admin_log.unshift(L(1, "المالك", a.p_approve ? "موافقة على حذف نهائي" : "رفض حذف نهائي", p.label, 0)); if (a.p_approve) T.admin_log.forEach(function (l) { if (String(l.id) === p.ref) { l.purged_at = iso(Date.now()); l.undo = null; } }); } }); return null; },
trash_list: function () { return { lg: T.admin_log.filter(function (l) { return /حذف/.test(l.action) && l.undo && !l.purged_at; }), ch: [], nt: [] }; },
trash_restore_product: function (a) { T.admin_log.forEach(function (l) { if (l.id === a.p_log && l.undo) { (l.undo.rows || []).forEach(function (r) { if (!T.products.some(function (p) { return p.id === r.id; })) T.products.push(r); }); l.undone = true; } }); return null; },
trash_purge_product: function (a) { return purge("prod", a.p_log, "حذف منتج نهائي"); }, trash_purge_cust_log: function (a) { return purge("custlog", a.p_id, "نشاط عميل"); },
trash_purge_customer: function (a) { return purge("cust", a.p_phone, "حساب عميل"); }, notif_purge: function (a) { return purge("notif", a.p_log, "إشعار"); }, notif_trash: function () { return null; },
chat_purge_room: function (a) { return purge("chat", a.p_room, "محادثة"); },
sm_vip_phones: function () { return T.sm_vip.map(function (v) { return v.phone; }); },
sm_vip_status: function (a) { var v = T.sm_vip.filter(function (x) { return x.phone === a.p_phone; })[0]; return v ? { vip: true, pct: v.pct, free_ship: v.free_ship, ends_at: v.ends_at } : { vip: false }; },
sm_set_vip: function (a) { T.sm_vip = T.sm_vip.filter(function (x) { return x.phone !== a.p_phone; }); if (a.p_on) T.sm_vip.push({ phone: a.p_phone, since: iso(Date.now()), by_user: ME_ID, pct: a.p_pct || 10, free_ship: !!a.p_free_ship, ends_at: a.p_ends || null }); return null; },
get_customer_perk: function (a) { return T.customer_perks.filter(function (x) { return x.phone === a.p_phone; })[0] || null; },
set_customer_perk: function () { return null; },
set_order_status: function (a) { setOrderStatus(a.p_code || a.p_id, a.p_status); T.admin_log.unshift(L(Object.keys(P).indexOf(ME_ID) + 1, me().name, "تغيير حالة طلب", (a.p_code || a.p_id) + " ← " + a.p_status, 0)); return null; },
set_order_flags: function () { return null; },
admin_sessions_list: function () { return []; }, admin_session_start: function () { return 1; }, admin_session_beat: function () { return null; }, admin_ping: function () { return null; },
sm_unsuspend_due: function () { return null; }, sm_payslip_get: function () { return []; }, sm_admin_susp_list: function () { return []; },
sm_admin_suspend: function (a) { T.admins.forEach(function (x) { if (x.user_id === a.p_user) { x.active = false; x.suspended_until = iso(NOW + (a.p_days || 7) * D); } }); return null; },
sm_admin_reopen: function (a) { T.admins.forEach(function (x) { if (x.user_id === a.p_user) { x.active = true; x.suspended_until = null; } }); return null; },
sm_admin_trash: function (a) { T.admins.forEach(function (x) { if (x.user_id === a.p_user) { x.active = false; x.deleted_at = iso(NOW); } }); return null; },
sm_admin_restore: function (a) { T.admins.forEach(function (x) { if (x.user_id === a.p_user) { x.active = true; x.deleted_at = null; } }); return null; },
sm_admin_susp_paid: function () { return null; },
set_admin_partner: function (a) { T.admins.forEach(function (x) { if (x.user_id === a.p_user) x.is_partner = !!a.p_on; }); return null; },
save_admin_push_sub: function () { return null; }, make_daily_report: function () { return null; }, make_daily_report_if_due: function () { return null; },
sm_ai_take: function () { return 19; }, sm_ai_take_user: function () { return 19; }
};
function purge(kind, ref, label) {
if (isOwner()) return { done: true };
var ex = PURGE.filter(function (p) { return p.kind === kind && p.ref === String(ref) && p.status === "pending"; })[0];
if (!ex) { PURGE.push({ id: PURGE.length + 1, kind: kind, ref: String(ref), label: label, requested_by: ME_ID, requested_name: me().name, status: "pending", created_at: iso(Date.now()) }); T.admin_log.unshift(L(Object.keys(P).indexOf(ME_ID) + 1, me().name, "طلب حذف نهائي", label + " — بانتظار موافقة المالك", 0)); }
return { pending: true };
}
function fn(name, body) {
if (name === "describe-product") return { name: "سيروم فيتامين C للتفتيح", name_en: "Vitamin C Brightening Serum", description: "سيروم خفيف بتركيز فيتامين C يفتّح البشرة ويقلل آثار التصبغات ويمنحها نضارة وإشراقة. مناسب للاستخدام الصباحي مع واقي الشمس.", description_en: "A lightweight vitamin C serum that brightens skin and fades dark spots.", category: "العناية بالبشرة", sub_category: (smDemoEv(w, "CAT")["العناية بالبشرة"] || [""])[0], is_men: false };
if (name === "sm-improve-text") return { text: (body && body.text ? body.text : "") + " ✨ (تم تحسين الصياغة بالذكاء الاصطناعي)" };
if (name === "sm-payroll-parse") return { salary: 4000, day_rate: null, late_rule: { minutes: 10, amount: 5 }, extra_rule: { minutes: 60, amount: 20 }, days_worked: 26, deductions: [{ title: "سلفة", amount: 200 }], bonuses: [{ title: "حافز مبيعات", amount: 300 }] };
return {};
}
var realFetch = w.fetch.bind(w);
w.fetch = function (input, init) {
var url = typeof input === "string" ? input : (input && input.url) || "";
if (url.indexOf(U) !== 0) return realFetch(input, init);
init = init || {};
var path = url.slice(U.length), method = (init.method || "GET").toUpperCase(), body = null;
try { body = init.body ? JSON.parse(init.body) : null; } catch (e) { }
var headers = init.headers || {}, res;
var done = function (s, b) { return Promise.resolve(new Response(s === 204 ? null : JSON.stringify(b === undefined ? null : b), { status: s, headers: { "Content-Type": "application/json" } })); };
try {
var m;
if ((m = path.match(/^\/rest\/v1\/rpc\/([a-z_0-9]+)/))) { var h = RPC[m[1]]; return done(200, h ? h(body || {}) : null); }
if ((m = path.match(/^\/functions\/v1\/([a-z0-9_-]+)/))) { return done(200, fn(m[1], body)); }
if ((m = path.match(/^\/rest\/v1\/([a-z_0-9]+)\??(.*)$/))) { res = rest(m[1], method, m[2], body, headers); return done(res.s, res.b); }
if (path.indexOf("/auth/") === 0) return done(200, { access_token: "x", refresh_token: "x", expires_in: 3600 });
if (path.indexOf("/storage/") === 0) return done(200, { Key: "demo" });
} catch (e) { return done(500, { message: String(e && e.message || e) }); }
return done(200, null);
};
var b64 = function (o) { return btoa(JSON.stringify(o)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_"); };
var FAKE = b64({ alg: "none" }) + "." + b64({ sub: ME_ID, role: "authenticated", email: "demo@demo.local", exp: 4102444800 }) + ".demo";
var SS = smDemoEv(w, "SS"), sess = JSON.stringify({ a: FAKE, r: "demo", e: 4102444800 });
var sp = w.Storage.prototype, g0 = sp.getItem, s0 = sp.setItem, r0 = sp.removeItem;
sp.getItem = function (k) { return k === SS ? sess : g0.call(this, k); };
sp.setItem = function (k, v) { if (k === SS) return; return s0.call(this, k, v); };
sp.removeItem = function (k) { if (k === SS) return; return r0.call(this, k); };
w.tok = function () { return Promise.resolve(FAKE); };
w.__demoRole = ROLE;
return true;
}
window.SMDemoMock = { install: install };
})();
