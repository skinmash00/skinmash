self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => { let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    // رسالة شات والأدمن فاتح اللوحة قدامه: الصفحة نفسها بتعرضها، مفيش داعي لإشعار
    if (d.room && l.some(c => c.visibilityState === "visible" && new URL(c.url).pathname.endsWith("/admin.html"))) return;
    const o = { body: d.body || "", icon: "favicon-512.png", badge: "favicon.png", tag: d.tag, renotify: !!d.tag, data: { url: d.url || "admin.html", room: d.room } };
    if (d.loud) { o.vibrate = [400, 150, 400, 150, 800]; o.requireInteraction = true; }
    return self.registration.showNotification(d.title || "SKIN MASH", o);
  })); });
self.addEventListener("notificationclick", e => { e.notification.close();
  const data = e.notification.data || {}, base = self.registration.scope.replace(/admin-push\/$/, ""), u = new URL(data.url || "admin.html", base).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => { for (const c of l) if (c.url.startsWith(base + "admin.html") && "focus" in c) { if (data.room) c.postMessage({ type: "open-chat", room: data.room }); return c.focus(); } return clients.openWindow(u); })); });
