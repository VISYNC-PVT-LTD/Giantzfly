// Sends every sitemap URL to IndexNow (Bing, Yandex and others; Google does not use it).
// Run after a deploy: npm run indexnow
const HOST = "giantzfly.com";
const KEY = "89fe979f940fcc862e747adea42fefbe"; // public by design: must match public/<key>.txt

const keyLocation = `https://${HOST}/${KEY}.txt`;
const keyFile = await fetch(keyLocation);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  console.error(`Key file not live at ${keyLocation}. Deploy first.`);
  process.exit(1);
}

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) {
  console.error(`Sitemap returned ${sitemap.status}`);
  process.exit(1);
}
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText}, ${urlList.length} URLs`);
process.exit(res.ok ? 0 : 1);
