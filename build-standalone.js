const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = __dirname;
let html = fs.readFileSync(path.join(root, "code.html"), "utf8");

function toDataUri(file, mime) {
  const buf = fs.readFileSync(path.join(root, file));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const logo = toDataUri("image_logo.jpg", "image/jpeg");
const photo = toDataUri("Josivam.jpeg", "image/jpeg");
const pdf = toDataUri("curriculo-josivam.pdf", "application/pdf");

html = html.split('src="image_logo.jpg"').join(`src="${logo}"`);
html = html.split('src="Josivam.jpeg"').join(`src="${photo}"`);
html = html.split('href="curriculo-josivam.pdf"').join('href="#" data-embedded-pdf="1"');

const inject = `
<script>
  window.EMBEDDED_PDF_DATA_URI = ${JSON.stringify(pdf)};
  function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function downloadEmbeddedPdf() {
    const dataUri = window.EMBEDDED_PDF_DATA_URI;
    if (isIOSDevice()) {
      // iOS Safari often blocks download attribute; open PDF instead.
      window.open(dataUri, "_blank");
      return;
    }
    const a = document.createElement("a");
    a.href = dataUri;
    a.download = "curriculo-josivam.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  document.querySelectorAll("[data-embedded-pdf]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      downloadEmbeddedPdf();
    });
  });
</script>
`;

if (!html.includes("EMBEDDED_PDF_DATA_URI")) {
  html = html.replace("</body>", `${inject}\n</body>`);
}

const out = path.join(root, "curriculo-completo.html");
fs.writeFileSync(out, html);
console.log("OK", out, "bytes=", fs.statSync(out).size);

const readmePath = path.join(root, "COMO-ABRIR.txt");
const zipPath = path.join(root, "curriculo-completo.zip");
fs.writeFileSync(
  readmePath,
  [
    "Currículo de Josivam RNS",
    "",
    "A leitura abre depois do download.",
    "",
    "1. Baixe este zip no celular ou no computador.",
    "2. Extraia (descompacte) a pasta.",
    "3. Abra curriculo-completo.html no Safari (iPhone) ou no Chrome (Android).",
    ""
  ].join("\r\n"),
  "utf8"
);

execFileSync(
  "powershell",
  [
    "-NoProfile",
    "-Command",
    "Compress-Archive -LiteralPath @('" +
      out.replace(/'/g, "''") +
      "','" +
      readmePath.replace(/'/g, "''") +
      "') -DestinationPath '" +
      zipPath.replace(/'/g, "''") +
      "' -Force"
  ],
  { stdio: "inherit" }
);
fs.unlinkSync(readmePath);
console.log("OK", zipPath, "bytes=", fs.statSync(zipPath).size);
