"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, Download, FileDown, Printer, Smartphone } from "lucide-react";

type Props = {
  id: string;
  name: string;
  courseTitle: string;
  standardRef: string;
  shortProviderLabel: string;
  issuedLong: string;
  expiresLong: string;
  issuedShort: string;
  expiresShort: string;
  qrDataUrl: string;
  token: string;
  verifyPath: string;
  instructor?: string;
  handsOn?: boolean;
};

type CertTheme = "blue" | "navy" | "black";

const THEME_CONFIG: Record<
  CertTheme,
  {
    label: string;
    swatch: string;
    primary: string;
    secondary: string;
    accent: string;
    badgeLabel: string;
    walletTitle: string;
    walletAccent: string;
  }
> = {
  blue: {
    label: "OnboardOps Blue",
    swatch: "#1d4ed8",
    primary: "#1d4ed8",
    secondary: "#1e3a8a",
    accent: "#2563eb",
    badgeLabel: "#1d4ed8",
    walletTitle: "#0369a1",
    walletAccent: "#0284c7",
  },
  navy: {
    label: "Classic Navy/Gold",
    swatch: "#0f2b5b",
    primary: "#0f2b5b",
    secondary: "#091b3a",
    accent: "#b59449",
    badgeLabel: "#b59449",
    walletTitle: "#0f2b5b",
    walletAccent: "#b59449",
  },
  black: {
    label: "Minimalist Black",
    swatch: "#09090b",
    primary: "#09090b",
    secondary: "#27272a",
    accent: "#52525b",
    badgeLabel: "#09090b",
    walletTitle: "#09090b",
    walletAccent: "#18181b",
  },
};

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function parseMonthYear(dateStr: string): { year: number; month: number } {
  const d = new Date(dateStr);
  if (!Number.isNaN(d.getTime())) {
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

function drawCertCanvas(
  p: Props,
  sigImg: HTMLImageElement | null,
  qrImg: HTMLImageElement | null,
  themeKey: CertTheme
): string {
  const t = THEME_CONFIG[themeKey];
  const W = 2200;
  const H = 1700;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;

  // White paper background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Subtle border
  ctx.strokeStyle = "#e4e4e7";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  // Top-left faceted geometric corner
  ctx.fillStyle = t.primary;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(440, 0);
  ctx.lineTo(0, 465);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = t.secondary;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(310, 0);
  ctx.lineTo(168, 285);
  ctx.lineTo(0, 250);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = t.accent;
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(168, 285);
  ctx.lineTo(0, 465);
  ctx.closePath();
  ctx.fill();

  // Bottom-right faceted geometric corner
  ctx.fillStyle = t.primary;
  ctx.beginPath();
  ctx.moveTo(W, H);
  ctx.lineTo(W, H - 470);
  ctx.lineTo(W - 565, H);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = t.secondary;
  ctx.beginPath();
  ctx.moveTo(W, H);
  ctx.lineTo(W, H - 325);
  ctx.lineTo(W - 290, H - 215);
  ctx.lineTo(W - 410, H);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = t.accent;
  ctx.beginPath();
  ctx.moveTo(W - 290, H - 215);
  ctx.lineTo(W, H - 325);
  ctx.lineTo(W, H - 470);
  ctx.lineTo(W - 180, H - 325);
  ctx.closePath();
  ctx.fill();

  // Top-right OnboardOps Certify badge
  const bx = W - 460;
  const by = 125;
  ctx.fillStyle = t.primary;
  ctx.beginPath();
  ctx.roundRect(bx, by, 92, 92, 18);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(bx + 24, by + 48);
  ctx.lineTo(bx + 41, by + 65);
  ctx.lineTo(bx + 69, by + 31);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#09090b";
  ctx.font = "800 32px Inter, system-ui, sans-serif";
  ctx.fillText("ONBOARDOPS", bx + 114, by + 42);
  ctx.fillStyle = t.badgeLabel;
  ctx.font = "700 26px Inter, system-ui, sans-serif";
  ctx.fillText("CERTIFY", bx + 114, by + 76);

  // Center text
  ctx.textAlign = "center";
  ctx.fillStyle = "#09090b";
  ctx.font = "800 96px Inter, system-ui, sans-serif";
  ctx.fillText("CERTIFICATE OF", W / 2, 415);
  ctx.fillText("COMPLETION", W / 2, 520);

  ctx.fillStyle = "#3f3f46";
  ctx.font = "400 34px Inter, system-ui, sans-serif";
  ctx.fillText("OnboardOps Certify certifies that", W / 2, 625);

  ctx.fillStyle = "#09090b";
  ctx.font = "700 70px Inter, system-ui, sans-serif";
  ctx.fillText(p.name, W / 2, 745);

  ctx.strokeStyle = "#3f3f46";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 420, 775);
  ctx.lineTo(W / 2 + 420, 775);
  ctx.stroke();

  ctx.fillStyle = "#3f3f46";
  ctx.font = "400 34px Inter, system-ui, sans-serif";
  ctx.fillText("has successfully completed the", W / 2, 860);

  ctx.fillStyle = "#09090b";
  ctx.font = "800 60px Inter, system-ui, sans-serif";
  ctx.fillText(p.courseTitle, W / 2, 955);

  ctx.fillStyle = "#52525b";
  ctx.font = "400 28px Inter, system-ui, sans-serif";
  ctx.fillText(
    "This certificate certifies that the individual listed above has successfully completed the",
    W / 2,
    1060
  );
  ctx.fillText(
    `cognitive training and examination in accordance with ${p.standardRef}${p.handsOn ? " · Hands-On Verified" : ""}.`,
    W / 2,
    1102
  );

  const instructorName = p.instructor || "Jordan Elwood Daniels";

  // Bottom left: Signature + Instructor
  ctx.textAlign = "left";
  if (sigImg) {
    const ratio = Math.min(320 / sigImg.width, 96 / sigImg.height);
    ctx.drawImage(sigImg, 210, 1270, sigImg.width * ratio, sigImg.height * ratio);
  }
  ctx.fillStyle = "#18181b";
  ctx.font = "600 30px Inter, system-ui, sans-serif";
  ctx.fillText(instructorName, 210, 1412);
  ctx.fillStyle = "#71717a";
  ctx.font = "400 24px Inter, system-ui, sans-serif";
  ctx.fillText("Instructor · OnboardOps Certify", 210, 1450);

  // Bottom right: Dates + ID + QR
  ctx.fillStyle = "#52525b";
  ctx.font = "400 28px Inter, system-ui, sans-serif";
  ctx.fillText(`Completion date: ${p.issuedLong}`, 930, 1345);
  ctx.fillText(`Valid through: ${p.expiresLong}`, 930, 1392);
  ctx.font = "500 24px 'JetBrains Mono', monospace";
  ctx.fillText(`ID#: ${p.id}`, 930, 1440);

  if (qrImg) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(1490, 1295, 150, 150);
    ctx.strokeStyle = "#e4e4e7";
    ctx.lineWidth = 2;
    ctx.strokeRect(1490, 1295, 150, 150);
    ctx.drawImage(qrImg, 1496, 1301, 138, 138);
  }

  return c.toDataURL("image/png");
}

function drawWalletCanvas(
  p: Props,
  sigImg: HTMLImageElement | null,
  qrImg: HTMLImageElement | null,
  themeKey: CertTheme
): string {
  const t = THEME_CONFIG[themeKey];
  const W = 1050;
  const H = 660;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Dashed cut border
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = "#a1a1aa";
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, W - 12, H - 12);
  ctx.restore();

  // Inner card border
  ctx.strokeStyle = "#e4e4e7";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, H - 44, 18);
  ctx.stroke();

  // Top tracked title
  ctx.textAlign = "center";
  ctx.fillStyle = t.walletTitle;
  ctx.font = "800 26px Inter, system-ui, sans-serif";
  ctx.fillText(p.courseTitle.toUpperCase(), W / 2, 76);

  ctx.strokeStyle = t.walletAccent;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(48, 96);
  ctx.lineTo(W - 48, 96);
  ctx.stroke();

  // Provider label left
  ctx.textAlign = "left";
  ctx.fillStyle = t.walletAccent;
  ctx.font = "800 52px Inter, system-ui, sans-serif";
  ctx.fillText(p.shortProviderLabel, 54, 168);
  ctx.fillText("Provider", 54, 222);

  // OnboardOps Certify badge right
  ctx.fillStyle = t.primary;
  ctx.beginPath();
  ctx.roundRect(W - 290, 128, 72, 72, 14);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W - 270, 166);
  ctx.lineTo(W - 257, 179);
  ctx.lineTo(W - 236, 152);
  ctx.stroke();

  ctx.fillStyle = "#09090b";
  ctx.font = "700 26px Inter, system-ui, sans-serif";
  ctx.fillText("OnboardOps", W - 204, 160);
  ctx.fillText("Certify", W - 204, 192);

  // Recipient name line
  ctx.fillStyle = "#09090b";
  ctx.font = "700 32px Inter, system-ui, sans-serif";
  ctx.fillText(p.name, 54, 295);
  ctx.strokeStyle = "#a1a1aa";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(54, 312);
  ctx.lineTo(W - 54, 312);
  ctx.stroke();

  // Compliance text
  ctx.fillStyle = "#3f3f46";
  ctx.font = "400 22px Inter, system-ui, sans-serif";
  ctx.fillText("The above individual has successfully completed the cognitive training and", 54, 355);
  ctx.fillText(
    `examination in accordance with ${p.standardRef}${p.handsOn ? " · Hands-On Verified" : ""}.`,
    54,
    386
  );

  // Dates + Instructor + Signature
  ctx.fillStyle = "#09090b";
  ctx.font = "600 24px Inter, system-ui, sans-serif";
  ctx.fillText(p.issuedShort, 54, 466);
  ctx.fillText(p.expiresShort, 340, 466);

  ctx.strokeStyle = "#a1a1aa";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(54, 476);
  ctx.lineTo(270, 476);
  ctx.moveTo(340, 476);
  ctx.lineTo(620, 476);
  ctx.stroke();

  ctx.fillStyle = "#71717a";
  ctx.font = "400 20px Inter, system-ui, sans-serif";
  ctx.fillText("Issue Date", 54, 504);
  ctx.fillText("Recommended Renewal", 340, 504);

  if (sigImg) {
    const ratio = Math.min(180 / sigImg.width, 52 / sigImg.height);
    ctx.drawImage(sigImg, 54, 535, sigImg.width * ratio, sigImg.height * ratio);
  }
  const instructorName = p.instructor || "Jordan Elwood Daniels";
  ctx.fillStyle = "#52525b";
  ctx.font = "400 21px Inter, system-ui, sans-serif";
  ctx.fillText(`Instructor: ${instructorName}`, 250, 574);

  if (qrImg) {
    ctx.strokeStyle = "#e4e4e7";
    ctx.lineWidth = 2;
    ctx.strokeRect(W - 180, 456, 124, 124);
    ctx.drawImage(qrImg, W - 174, 462, 112, 112);
  }

  return c.toDataURL("image/png");
}

function downloadDataUrl(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
}

export function CertImages(props: Props) {
  const [theme, setTheme] = useState<CertTheme>("blue");
  const [certPng, setCertPng] = useState<string>("");
  const [walletPng, setWalletPng] = useState<string>("");
  const [origin, setOrigin] = useState<string>("https://onboardops.org");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadImg("/signature.png").catch(() => null),
      loadImg(props.qrDataUrl).catch(() => null),
    ]).then(([sig, qr]) => {
      if (cancelled) return;
      setCertPng(drawCertCanvas(props, sig, qr, theme));
      setWalletPng(drawWalletCanvas(props, sig, qr, theme));
    });
    return () => {
      cancelled = true;
    };
  }, [props, theme]);

  const pdfUrl = `/api/certify/certificate/pdf?token=${encodeURIComponent(props.token)}&theme=${theme}`;
  const passUrl = `/certify/pass?token=${encodeURIComponent(props.token)}`;

  const issueMY = parseMonthYear(props.issuedShort || props.issuedLong);
  const expMY = parseMonthYear(props.expiresShort || props.expiresLong);
  const certUrl = `${origin}${props.verifyPath}`;
  const linkedInUrl =
    `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME` +
    `&name=${encodeURIComponent(props.courseTitle)}` +
    `&organizationName=OnboardOps%20Certify` +
    `&issueYear=${issueMY.year}` +
    `&issueMonth=${issueMY.month}` +
    `&expirationYear=${expMY.year}` +
    `&expirationMonth=${expMY.month}` +
    `&certUrl=${encodeURIComponent(certUrl)}` +
    `&certId=${encodeURIComponent(props.id)}`;

  return (
    <div className="space-y-8">
      <div className="no-print space-y-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px] font-medium text-ink">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            Certificate ready ({props.id}). Right-click to save images, or download PDF/PNG below.
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Certificate theme">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-soft">Theme:</span>
            {(Object.keys(THEME_CONFIG) as CertTheme[]).map((key) => {
              const item = THEME_CONFIG[key];
              const active = theme === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTheme(key)}
                  aria-pressed={active}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-md border px-2.5 text-[12px] font-medium transition ${
                    active
                      ? "border-accent bg-accent text-accent-fg"
                      : "border-line bg-surface text-ink hover:bg-muted"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/40"
                    style={{ backgroundColor: item.swatch }}
                  />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/certify/my-certificates" className="btn">
            My Certificates
          </Link>
          <Link href={props.verifyPath} className="btn">
            Verify Link
          </Link>
          <Link href={passUrl} className="btn">
            <Smartphone className="h-3.5 w-3.5" /> Mobile Pass
          </Link>
          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="btn">
            <Award className="h-3.5 w-3.5" /> Add to LinkedIn
          </a>
          {certPng && (
            <button
              type="button"
              onClick={() => downloadDataUrl(certPng, `OnboardOps-Certificate-${props.id}.png`)}
              className="btn"
            >
              <Download className="h-3.5 w-3.5" /> Certificate PNG
            </button>
          )}
          {walletPng && (
            <button
              type="button"
              onClick={() => downloadDataUrl(walletPng, `OnboardOps-WalletCard-${props.id}.png`)}
              className="btn"
            >
              <Download className="h-3.5 w-3.5" /> Wallet PNG
            </button>
          )}
          <a href={pdfUrl} download={`OnboardOps-Certificate-${props.id}.pdf`} className="btn-primary">
            <FileDown className="h-3.5 w-3.5" /> Save as PDF
          </a>
          <button type="button" onClick={() => window.print()} className="btn">
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
        </div>
      </div>

      {/* Real Certificate PNG Image */}
      <div className="flex justify-center">
        {certPng ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={certPng}
            alt={`Certificate of Completion for ${props.name} - ${props.courseTitle}`}
            className="w-full max-w-[900px] border border-line bg-white shadow-sm print:border-0 print:shadow-none"
          />
        ) : (
          <div className="flex h-[540px] w-full max-w-[900px] items-center justify-center border border-line bg-surface text-sm text-soft">
            Rendering certificate image…
          </div>
        )}
      </div>

      {/* Real Wallet Provider Card PNG Image */}
      <div className="flex flex-col items-center">
        <p className="no-print mb-3 text-xs font-medium uppercase tracking-wider text-soft">
          Printable Wallet Card (Real Image · Cut along dashed line)
        </p>
        {walletPng ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={walletPng}
            alt={`Wallet Provider Card for ${props.name} - ${props.courseTitle}`}
            className="w-full max-w-[400px] bg-white"
          />
        ) : (
          <div className="flex h-[250px] w-[400px] items-center justify-center border border-line bg-surface text-xs text-soft">
            Rendering wallet card image…
          </div>
        )}
      </div>
    </div>
  );
}
