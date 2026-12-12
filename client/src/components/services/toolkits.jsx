// Brand marks for each discipline's toolkit folder. Logos are the trademarks
// of their owners and are used here only to name the tools Verendal works with.

const mark = (src, width = "56%") => (
  <img
    src={src}
    alt=""
    draggable={false}
    className="h-auto object-contain"
    style={{ width }}
  />
);

const designFigma = (
  <svg viewBox="0 0 200 300" width="34%" height="51%" aria-hidden="true">
    <path fill="#0acf83" d="M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50z" />
    <path fill="#a259ff" d="M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50z" />
    <path fill="#f24e1e" d="M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50z" />
    <path fill="#ff7262" d="M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50V0z" />
    <path fill="#1abcfe" d="M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50z" />
  </svg>
);

const designHiggsfield = (
  <svg viewBox="40 40 432 432" width="62%" height="62%" aria-hidden="true">
    <path
      fill="#0a0a0a"
      d="M419.055 253.911L418.753 250.505C415.893 217.823 395.28 156.334 338.099 156.334C295.668 156.334 263.614 199.548 235.326 237.647C212.754 268.158 193.196 294.333 171.676 294.333C165.956 293.715 158.585 290.771 154.073 284.112C150.009 278.069 148.957 270.326 151.062 261.032C154.37 246.318 173.332 232.688 193.343 218.129C204.325 210.386 215.613 202.176 223.438 194.278C246.011 171.82 257.446 155.557 257.446 129.383C257.446 103.21 243.453 90.1964 231.716 84.6198C208.242 73.471 173.785 79.9756 151.817 99.4937C148.508 102.593 145.195 105.532 142.185 108.32C120.065 128.611 105.17 142.397 71.0117 131.861V174.298C116.304 194.899 154.375 155.557 168.821 137.437C179.954 125.512 191.691 118.541 200.421 118.541H200.874C204.787 118.696 208.095 120.246 210.506 123.034C214.419 127.683 215.924 133.104 215.169 139.142C213.513 151.845 200.723 166.71 177.249 182.974C149.712 202.025 103.669 233.931 100.055 274.046C97.3457 302.857 111.792 331.664 134.364 342.813C187.028 368.523 219.082 324.227 253.085 277.452C279.117 241.364 303.795 207.136 338.103 207.136C368.949 207.136 380.385 233.465 380.385 250.039V253.294L377.375 253.911C302.591 267.542 261.812 339.718 261.812 373.016C261.812 406.317 289.198 434.817 322.903 434.817C362.328 434.817 411.079 400.122 418.905 302.546L419.207 298.986H450.354V253.915L419.055 253.911ZM378.276 303.936C372.259 362.326 343.215 389.588 325.611 389.588C317.636 389.588 306.504 382.771 306.504 370.073C306.504 355.826 327.117 312.612 373.462 299.758L378.879 298.364L378.276 303.936Z"
    />
  </svg>
);

const designHotjar = (
  <svg viewBox="0 0 24 24" width="46%" height="46%" aria-hidden="true">
    <path
      fill="#ffffff"
      d="M10.119 9.814C12.899 8.27 16.704 6.155 16.704 0h-4.609c0 3.444-1.676 4.375-4.214 5.786C5.1 7.33 1.295 9.444 1.295 15.6h4.61c0-3.444 1.676-4.376 4.214-5.786zM18.096 8.4c0 3.444-1.677 4.376-4.215 5.785-2.778 1.544-6.585 3.66-6.585 9.815h4.609c0-3.444 1.676-4.376 4.214-5.786 2.78-1.544 6.586-3.658 6.586-9.814h-4.609z"
    />
  </svg>
);

const designAfterEffects = (
  <svg viewBox="28 26 200 200" width="70%" height="70%" aria-hidden="true">
    <path
      fill="#9999ff"
      d="M102.843 149.333H63.172L55.1 174.454a2.02 2.02 0 0 1-1.901 1.547L32.947 176q-1.72 0-1.202-1.89l34.347-98.509l.343-1.035l.114-.354l.23-.74c.114-.382.228-.787.343-1.226c.45-2.291.68-4.62.687-6.955a1.063 1.063 0 0 1 1.202-1.202h27.306q1.2 0 1.374.859l38.983 109.335q.515 1.718-1.03 1.717h-22.326a1.59 1.59 0 0 1-1.717-1.202zm-33.488-21.181h27.134l-.387-1.277l-.621-2.022l-.909-2.896l-1.745-5.467l-1.662-5.254l-3.092-9.789a336 336 0 0 1-2.46-8.138l-.878-3.096l-.948-3.393l-.866-3.147h-.172a139 139 0 0 1-3.136 12.23l-1.16 3.723l-2.79 9l-1.414 4.585q-.383 1.242-.765 2.456l-.76 2.398l-.756 2.342l-.752 2.284l-.748 2.227q-.559 1.65-1.113 3.234m130.518 11.404h-33.831a24.1 24.1 0 0 0 3.263 9.461a17.67 17.67 0 0 0 7.813 6.44a32.6 32.6 0 0 0 13.653 2.676a62 62 0 0 0 11.077-1.216a40.8 40.8 0 0 0 9.523-2.482q.859-.685.86.858v16.315c.028.445-.061.889-.259 1.288c-.196.312-.46.576-.772.773a43.7 43.7 0 0 1-10.64 3.17a75.5 75.5 0 0 1-15.113 1.287q-11.814 0-19.917-3.545l-.52-.233a36.4 36.4 0 0 1-13.394-10.132a39.7 39.7 0 0 1-7.385-13.996A55.1 55.1 0 0 1 142 134.678a54.1 54.1 0 0 1 2.662-16.916a44.2 44.2 0 0 1 7.985-14.597a38.4 38.4 0 0 1 12.88-10.133c5.037-2.46 10.991-3.343 17.860-3.343a38.8 38.8 0 0 1 16.573 3.263a29.2 29.2 0 0 1 11.248 8.495a39 39 0 0 1 6.354 12.107a43.2 43.2 0 0 1 2.061 13.052q0 3.78-.257 6.87l-.153 1.764l-.16 1.674l-.095.848l-.022.179a1.556 1.556 0 0 1-1.545 1.374l-.471.01l-.587.03l-.457.033l-1.068.091l-.938.093q-.383.04-.795.075l-.851.067l-.909.06l-.965.05l-1.022.043l-.533.018l-1.107.03c-1.095.027-2.217-.041-3.368-.125l-1.746-.128a40 40 0 0 0-2.7-.106m-33.831-15.645h23.386l1.992-.013l1.354-.019l.877-.02l.984-.034a6 6 0 0 0 2.49-.825v-1.03a13.7 13.7 0 0 0-.686-3.95a14.03 14.03 0 0 0-13.910-9.790a14.92 14.92 0 0 0-14.169 8.072a24.8 24.8 0 0 0-2.318 7.61"
    />
  </svg>
);

const TOOLKITS = {
  software: [
    { label: "React", background: "linear-gradient(135deg,#1d2330,#0b0e14)", node: mark("/assets/tools/react.svg", "58%") },
    { label: "TypeScript", background: "linear-gradient(135deg,#3178c6,#235a9a)", node: mark("/assets/tools/typescript.svg", "50%") },
    { label: "Node.js", background: "linear-gradient(135deg,#3a9a3f,#236b28)", node: mark("/assets/tools/node.svg", "58%") },
    { label: "PostgreSQL", background: "linear-gradient(135deg,#4169e1,#2c4d9e)", node: mark("/assets/tools/postgresql.svg", "56%") },
  ],
  "ai-automation": [
    { label: "OpenAI", background: "linear-gradient(135deg,#1c1c1c,#0a0a0a)", node: mark("/assets/tools/openai.svg", "52%") },
    { label: "Anthropic", background: "linear-gradient(135deg,#e0b190,#c9906a)", node: mark("/assets/tools/anthropic.svg", "52%") },
    { label: "Gemini", background: "linear-gradient(135deg,#8a70e8,#5640b8)", node: mark("/assets/tools/gemini.svg", "52%") },
    { label: "n8n", background: "linear-gradient(135deg,#ff6d8d,#e0365c)", node: mark("/assets/tools/n8n.svg", "54%") },
  ],
  design: [
    { label: "Figma", background: "linear-gradient(135deg,#2c2c2c,#141414)", node: designFigma },
    { label: "Higgsfield", background: "linear-gradient(135deg,#e2ff5a,#c6f500)", node: designHiggsfield },
    { label: "Hotjar", background: "linear-gradient(135deg,#ff6a3d,#ff3c00)", node: designHotjar },
    { label: "After Effects", background: "linear-gradient(135deg,#1a1a7a,#00005b)", node: designAfterEffects },
  ],
  growth: [
    { label: "Analytics", background: "linear-gradient(135deg,#f9ab00,#e37400)", node: mark("/assets/tools/google-analytics.svg", "54%") },
    { label: "Search Console", background: "linear-gradient(135deg,#4f95ff,#2f6fd0)", node: mark("/assets/tools/search-console.svg", "54%") },
    { label: "Semrush", background: "linear-gradient(135deg,#ff7a4d,#e0501c)", node: mark("/assets/tools/semrush.svg", "58%") },
    { label: "Hotjar", background: "linear-gradient(135deg,#ff6a3d,#ff3c00)", node: designHotjar },
  ],
  "it-systems": [
    { label: "Linux", background: "linear-gradient(135deg,#fdd835,#e8b400)", node: mark("/assets/tools/linux.svg", "56%") },
    { label: "Microsoft", background: "linear-gradient(135deg,#0a84ff,#005fb8)", node: mark("/assets/tools/microsoft.svg", "46%") },
    { label: "Cisco", background: "linear-gradient(135deg,#2cb5e8,#0f7fae)", node: mark("/assets/tools/cisco.svg", "62%") },
    { label: "Grafana", background: "linear-gradient(135deg,#ff8a1e,#d45a00)", node: mark("/assets/tools/grafana.svg", "54%") },
  ],
  "cloud-devops": [
    { label: "AWS", background: "linear-gradient(135deg,#2b3a4d,#141c27)", node: mark("/assets/tools/aws.svg", "62%") },
    { label: "Docker", background: "linear-gradient(135deg,#35a9ff,#1a76be)", node: mark("/assets/tools/docker.svg", "58%") },
    { label: "Kubernetes", background: "linear-gradient(135deg,#4b82ff,#2452b8)", node: mark("/assets/tools/kubernetes.svg", "58%") },
    { label: "Terraform", background: "linear-gradient(135deg,#9a66d6,#5c2f90)", node: mark("/assets/tools/terraform.svg", "54%") },
  ],
};

export function getToolkit(slug) {
  return TOOLKITS[slug] ?? TOOLKITS.software;
}

export default TOOLKITS;
