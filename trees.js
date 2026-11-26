const treeTypes = ["round", "pine", "blossom", "autumn", "tall"];

function treeShape(type) {
    const trunk = '<rect x="-4" y="-40" width="8" height="40" rx="3" fill="#8A5A3B" />';
    if (type === "pine") {
        return trunk + '<polygon points="0,-100 -28,-50 28,-50" fill="#1F7A50" />'
            + '<polygon points="0,-78 -32,-28 32,-28" fill="#2E9E6A" />';
    } else if (type === "blossom") {
        return trunk + '<circle cx="0" cy="-58" r="28" fill="#46B57F" />'
            + '<circle cx="-12" cy="-66" r="5" fill="#F7B8C8" />'
            + '<circle cx="10" cy="-52" r="5" fill="#F7B8C8" />'
            + '<circle cx="8" cy="-74" r="4" fill="#F7B8C8" />';
    } else if (type === "autumn") {
        return trunk + '<circle cx="0" cy="-58" r="28" fill="#E39B3B" />'
            + '<circle cx="12" cy="-48" r="14" fill="#D9772E" />';
    } else if (type === "tall") {
        return trunk + '<ellipse cx="0" cy="-68" rx="20" ry="42" fill="#5FBF8A" />';
    }
    return trunk + '<circle cx="0" cy="-58" r="28" fill="#2E9E6A" />';
}

function drawSvg(target, markup) {
    const doc = new DOMParser().parseFromString(
        '<svg xmlns="http://www.w3.org/2000/svg">' + markup + '</svg>',
        "image/svg+xml"
    );
    target.replaceChildren(...doc.documentElement.childNodes);
}