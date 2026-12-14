
/**
 * GitHub Raw CDN Redirect
 * Loon 3.5.1+
 */

const url = $request.url;
const args = $argument || {};

// 兼容对象参数和字符串参数
const cdn = typeof args === "string"
    ? args
    : args.cdn;

const prefix = String(
    cdn || "https://v6.gh-proxy.org/"
).replace(/\/+$/, "");

console.log("[GitHub Raw] Original: " + url);
console.log("[GitHub Raw] CDN: " + prefix);

// 再次检查域名
if (!/^https:\/\/raw\.githubusercontent\.com\//i.test(url)) {
    console.log("[GitHub Raw] Not matched");
    $done({});
} else if (!/^https?:\/\//i.test(prefix)) {
    console.log("[GitHub Raw] Invalid CDN");
    $done({});
} else {
    const newURL = prefix + "/" + url;

    console.log("[GitHub Raw] Redirect: " + newURL);

    $done({
        url: newURL
    });
}
