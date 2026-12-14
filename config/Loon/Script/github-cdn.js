/**
 * GitHub CDN Redirect
 * Loon Request Script
 */

const requestURL = $request.url;

// 正确读取 Loon 插件对象参数
const args = $argument || {};
const cdn = args.cdn || "https://v6.gh-proxy.org/";

const prefix = String(cdn).replace(/\/+$/, "");

// 匹配 GitHub 下载链接
const isGitHubDownload =
    /^https:\/\/github\.com\/[^?#]+\/(?:releases\/download|archive)\//i.test(requestURL) ||
    /^https:\/\/raw\.githubusercontent\.com\//i.test(requestURL);

if (!isGitHubDownload) {
    console.log("[GitHub CDN] Not matched: " + requestURL);
    $done({});
} else if (!/^https?:\/\//i.test(prefix)) {
    console.log("[GitHub CDN] Invalid CDN: " + prefix);
    $done({});
} else {
    const newURL = prefix + "/" + requestURL;

    console.log("[GitHub CDN] Redirect:");
    console.log("Original: " + requestURL);
    console.log("Target: " + newURL);

    $done({
        url: newURL
    });
}
