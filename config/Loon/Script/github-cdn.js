/**
 * GitHub CDN Redirect
 * Loon Request Script
 */

const requestURL = $request.url;
const cdn = String($argument || "https://v6.gh-proxy.org/")
    .replace(/\/+$/, "");

// 仅处理 GitHub 下载链接
const isGitHubDownload =
    /^https:\/\/github\.com\/[^?#]+\/(?:releases\/download|archive)\//i.test(requestURL) ||
    /^https:\/\/raw\.githubusercontent\.com\//i.test(requestURL);

if (!isGitHubDownload || !/^https?:\/\//i.test(cdn)) {
    $done({});
} else {
    const newURL = cdn + "/" + requestURL;

    console.log("[GitHub CDN] " + requestURL + " -> " + newURL);

    $done({
        url: newURL
    });
}
