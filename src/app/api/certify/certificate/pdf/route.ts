import fs from "node:fs/promises";
import path from "node:path";
import QRCode from "qrcode";
import { PDFDocument, PDFFont, RGB, StandardFonts, rgb } from "pdf-lib";
import { verifyCertificateToken } from "@/lib/certify/cert-token";
import { getCourse } from "@/lib/certify/courses";

export const dynamic = "force-dynamic";

type CertTheme = "blue" | "navy" | "black";

const THEMES: Record<
  CertTheme,
  {
    primary: RGB;
    secondary: RGB;
    accent: RGB;
    badgeLabel: RGB;
    walletTitle: RGB;
    walletAccent: RGB;
  }
> = {
  blue: {
    primary: rgb(29 / 255, 78 / 255, 216 / 255),
    secondary: rgb(30 / 255, 58 / 255, 138 / 255),
    accent: rgb(37 / 255, 99 / 255, 235 / 255),
    badgeLabel: rgb(29 / 255, 78 / 255, 216 / 255),
    walletTitle: rgb(3 / 255, 105 / 255, 161 / 255),
    walletAccent: rgb(2 / 255, 132 / 255, 199 / 255),
  },
  navy: {
    primary: rgb(15 / 255, 43 / 255, 91 / 255),
    secondary: rgb(9 / 255, 27 / 255, 58 / 255),
    accent: rgb(181 / 255, 148 / 255, 73 / 255),
    badgeLabel: rgb(181 / 255, 148 / 255, 73 / 255),
    walletTitle: rgb(15 / 255, 43 / 255, 91 / 255),
    walletAccent: rgb(181 / 255, 148 / 255, 73 / 255),
  },
  black: {
    primary: rgb(9 / 255, 9 / 255, 11 / 255),
    secondary: rgb(39 / 255, 39 / 255, 42 / 255),
    accent: rgb(82 / 255, 82 / 255, 91 / 255),
    badgeLabel: rgb(9 / 255, 9 / 255, 11 / 255),
    walletTitle: rgb(9 / 255, 9 / 255, 11 / 255),
    walletAccent: rgb(24 / 255, 24 / 255, 27 / 255),
  },
};

function drawTrackedCenteredText(
  page: ReturnType<PDFDocument["addPage"]>,
  text: string,
  centerX: number,
  y: number,
  size: number,
  font: PDFFont,
  color: RGB,
  tracking: number
) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => font.widthOfTextAtSize(ch, size));
  const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * tracking;
  let x = centerX - totalW / 2;
  for (let i = 0; i < chars.length; i++) {
    page.drawText(chars[i], { x, y, size, font, color });
    x += widths[i] + tracking;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token") ?? "";
  const rawTheme = searchParams.get("theme");
  const themeKey: CertTheme = rawTheme === "navy" || rawTheme === "black" ? rawTheme : "blue";
  const t = THEMES[themeKey];

  const verified = token ? verifyCertificateToken(token) : { valid: false as const };
  if (!verified.valid) {
    return Response.json({ error: "Invalid certificate token." }, { status: 404 });
  }

  const course = getCourse(verified.payload.courseSlug)!;
  const instructorName = verified.payload.instructor || "Jordan Elwood Daniels";
  const verifyUrl = `${process.env.APP_URL || "https://onboardops.org"}/certify/verify?token=${encodeURIComponent(token)}`;
  const qrPng = await QRCode.toBuffer(verifyUrl, { width: 240, margin: 1 });

  let sigBytes: Buffer | null = null;
  try {
    sigBytes = await fs.readFile(path.join(process.cwd(), "public", "signature.png"));
  } catch {}

  const pdf = await PDFDocument.create();
  // Letter Landscape: 792 x 612 pt
  const page = pdf.addPage([792, 612]);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdf.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdf.embedFont(StandardFonts.Courier);

  const ink = rgb(9 / 255, 9 / 255, 11 / 255);
  const soft = rgb(82 / 255, 82 / 255, 91 / 255);
  const muted = rgb(161 / 255, 161 / 255, 170 / 255);
  const lightBorder = rgb(228 / 255, 228 / 255, 231 / 255);

  // White background
  page.drawRectangle({ x: 0, y: 0, width: 792, height: 612, color: rgb(1, 1, 1) });

  // Top-left geometric corner (PDF y=612 is top)
  page.drawSvgPath("M 0 0 L 180 0 L 0 190 Z", { x: 0, y: 612, color: t.primary });
  page.drawSvgPath("M 0 0 L 125 0 L 68 116 L 0 100 Z", { x: 0, y: 612, color: t.secondary });
  page.drawSvgPath("M 0 100 L 68 116 L 0 190 Z", { x: 0, y: 612, color: t.accent });

  // Bottom-right geometric corner
  page.drawSvgPath("M 260 220 L 260 35 L 35 220 Z", { x: 792 - 260, y: 220, color: t.primary });
  page.drawSvgPath("M 260 220 L 260 95 L 150 138 L 100 220 Z", { x: 792 - 260, y: 220, color: t.secondary });
  page.drawSvgPath("M 150 138 L 260 95 L 260 35 L 195 95 Z", { x: 792 - 260, y: 220, color: t.accent });

  // Top-right OnboardOps Certify mark
  page.drawRectangle({ x: 608, y: 528, width: 34, height: 34, color: t.primary });
  page.drawSvgPath("M 8 17 L 15 24 L 27 11", { x: 608, y: 562, borderColor: rgb(1, 1, 1), borderWidth: 3 });
  page.drawText("ONBOARDOPS", { x: 650, y: 547, size: 11, font: fontBold, color: ink });
  page.drawText("CERTIFY", { x: 650, y: 534, size: 10, font: fontBold, color: t.badgeLabel });

  const centerText = (text: string, y: number, size: number, font = fontReg, color = ink) => {
    const w = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (792 - w) / 2, y, size, font, color });
  };

  centerText("CERTIFICATE OF", 475, 34, fontBold, ink);
  centerText("COMPLETION", 436, 34, fontBold, ink);
  centerText("OnboardOps Certify certifies that", 398, 12, fontReg, soft);

  centerText(verified.payload.name, 355, 24, fontBold, ink);
  page.drawLine({ start: { x: 220, y: 344 }, end: { x: 572, y: 344 }, thickness: 1, color: ink });

  centerText("has successfully completed the", 316, 12, fontReg, soft);
  centerText(course.title, 282, 22, fontBold, ink);

  const stmt1 = "This certificate certifies that the individual listed above has successfully completed the cognitive";
  const stmt2 = `training and examination in accordance with ${course.standardRef}${verified.payload.handsOn ? " · Hands-On Verified" : ""}.`;
  centerText(stmt1, 246, 10.5, fontReg, soft);
  centerText(stmt2, 231, 10.5, fontReg, soft);

  const sigImg = sigBytes ? await pdf.embedPng(sigBytes) : null;
  const qrImg = await pdf.embedPng(qrPng);

  // Signature bottom-left
  if (sigImg) {
    const dims = sigImg.scale(0.18);
    page.drawImage(sigImg, { x: 84, y: 122, width: Math.min(140, dims.width), height: Math.min(44, dims.height) });
  }
  page.drawText(instructorName, { x: 84, y: 104, size: 11, font: fontBold, color: ink });
  page.drawText("Instructor · OnboardOps Certify", { x: 84, y: 90, size: 9.5, font: fontReg, color: soft });

  const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const fmtShort = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "2-digit", day: "2-digit" });

  page.drawText(`Completion date: ${fmt(verified.payload.issuedAt)}`, { x: 340, y: 126, size: 10, font: fontReg, color: ink });
  page.drawText(`Valid through: ${fmt(verified.payload.expiresAt)}`, { x: 340, y: 110, size: 10, font: fontReg, color: ink });
  page.drawText(`ID#: ${verified.payload.id}`, { x: 340, y: 94, size: 9.5, font: fontMono, color: soft });

  page.drawImage(qrImg, { x: 545, y: 88, width: 52, height: 52 });

  // Page 2: CR80 Printable Wallet Provider Card (3.375" x 2.125" = 243 x 153 pt) centered on Letter page
  const page2 = pdf.addPage([792, 612]);
  page2.drawRectangle({ x: 0, y: 0, width: 792, height: 612, color: rgb(1, 1, 1) });

  const cardW = 243;
  const cardH = 153;
  const cx = (792 - cardW) / 2;
  const cy = (612 - cardH) / 2;

  const helperLabel = 'CR80 PRINTABLE WALLET PROVIDER CARD (3.375" x 2.125") · CUT ALONG DASHED LINE';
  const helperW = fontBold.widthOfTextAtSize(helperLabel, 7.5);
  page2.drawText(helperLabel, { x: (792 - helperW) / 2, y: cy + cardH + 14, size: 7.5, font: fontBold, color: soft });

  // Dashed cut border around CR80 card
  page2.drawLine({ start: { x: cx, y: cy }, end: { x: cx + cardW, y: cy }, thickness: 0.75, color: muted, dashArray: [4, 3] });
  page2.drawLine({ start: { x: cx, y: cy + cardH }, end: { x: cx + cardW, y: cy + cardH }, thickness: 0.75, color: muted, dashArray: [4, 3] });
  page2.drawLine({ start: { x: cx, y: cy }, end: { x: cx, y: cy + cardH }, thickness: 0.75, color: muted, dashArray: [4, 3] });
  page2.drawLine({ start: { x: cx + cardW, y: cy }, end: { x: cx + cardW, y: cy + cardH }, thickness: 0.75, color: muted, dashArray: [4, 3] });

  // Inner card border
  page2.drawRectangle({
    x: cx + 5,
    y: cy + 5,
    width: cardW - 10,
    height: cardH - 10,
    borderColor: lightBorder,
    borderWidth: 0.6,
  });

  // Tracked-out course title at top
  const upperTitle = course.title.toUpperCase();
  let titleSize = 6.2;
  const tracking = 0.65;
  while (titleSize > 4.2) {
    const w = fontBold.widthOfTextAtSize(upperTitle, titleSize) + Math.max(0, upperTitle.length - 1) * tracking;
    if (w <= cardW - 24) break;
    titleSize -= 0.3;
  }
  drawTrackedCenteredText(page2, upperTitle, cx + cardW / 2, cy + cardH - 17, titleSize, fontBold, t.walletTitle, tracking);
  page2.drawLine({
    start: { x: cx + 11, y: cy + cardH - 22 },
    end: { x: cx + cardW - 11, y: cy + cardH - 22 },
    thickness: 1.2,
    color: t.walletAccent,
  });

  // Provider label left
  const shortProviderLabel =
    course.slug === "basic-life-support"
      ? "BLS"
      : course.slug === "bloodborne-pathogens"
        ? "BBP"
        : course.category === "Food Safety"
          ? "Food Safety"
          : "Safety";

  const providerSize = shortProviderLabel.length > 6 ? 10.5 : 12;
  page2.drawText(shortProviderLabel, { x: cx + 12, y: cy + cardH - 39, size: providerSize, font: fontBold, color: t.walletAccent });
  page2.drawText("Provider", { x: cx + 12, y: cy + cardH - 52, size: providerSize, font: fontBold, color: t.walletAccent });

  // OnboardOps Certify mark right
  const badgeX = cx + cardW - 68;
  const badgeY = cy + cardH - 47;
  page2.drawRectangle({ x: badgeX, y: badgeY, width: 17, height: 17, color: t.primary });
  page2.drawSvgPath("M 4 8.5 L 7.5 12 L 13.5 5.5", {
    x: badgeX,
    y: badgeY + 17,
    borderColor: rgb(1, 1, 1),
    borderWidth: 1.8,
  });
  page2.drawText("OnboardOps", { x: badgeX + 21, y: badgeY + 9.5, size: 6.2, font: fontBold, color: ink });
  page2.drawText("Certify", { x: badgeX + 21, y: badgeY + 2, size: 6.2, font: fontBold, color: ink });

  // Student name + underline
  page2.drawText(verified.payload.name, { x: cx + 12, y: cy + 80, size: 8, font: fontBold, color: ink });
  page2.drawLine({ start: { x: cx + 12, y: cy + 76 }, end: { x: cx + cardW - 12, y: cy + 76 }, thickness: 0.6, color: muted });

  // Compliance statement
  page2.drawText("The above individual has successfully completed the cognitive training and", {
    x: cx + 12,
    y: cy + 65,
    size: 5.2,
    font: fontReg,
    color: soft,
  });
  page2.drawText(
    `examination in accordance with ${course.standardRef}${verified.payload.handsOn ? " · Hands-On Verified" : ""}.`,
    {
      x: cx + 12,
      y: cy + 58,
      size: 5.2,
      font: fontReg,
      color: soft,
    }
  );

  // Issue Date & Recommended Renewal
  page2.drawText(fmtShort(verified.payload.issuedAt), { x: cx + 12, y: cy + 41, size: 6, font: fontBold, color: ink });
  page2.drawText(fmtShort(verified.payload.expiresAt), { x: cx + 82, y: cy + 41, size: 6, font: fontBold, color: ink });
  page2.drawLine({ start: { x: cx + 12, y: cy + 38 }, end: { x: cx + 66, y: cy + 38 }, thickness: 0.5, color: muted });
  page2.drawLine({ start: { x: cx + 82, y: cy + 38 }, end: { x: cx + 150, y: cy + 38 }, thickness: 0.5, color: muted });
  page2.drawText("Issue Date", { x: cx + 12, y: cy + 31, size: 5, font: fontReg, color: soft });
  page2.drawText("Recommended Renewal", { x: cx + 82, y: cy + 31, size: 5, font: fontReg, color: soft });

  // Signature + Instructor bottom left
  if (sigImg) {
    const scale = Math.min(44 / sigImg.width, 14 / sigImg.height);
    page2.drawImage(sigImg, {
      x: cx + 12,
      y: cy + 12,
      width: sigImg.width * scale,
      height: sigImg.height * scale,
    });
  }
  page2.drawText(`Instructor: ${instructorName}`, { x: cx + 60, y: cy + 15, size: 5.2, font: fontReg, color: soft });

  // QR Code bottom right
  page2.drawRectangle({
    x: cx + cardW - 42,
    y: cy + 11,
    width: 30,
    height: 30,
    borderColor: lightBorder,
    borderWidth: 0.6,
  });
  page2.drawImage(qrImg, { x: cx + cardW - 40.5, y: cy + 12.5, width: 27, height: 27 });

  const pdfBytes = await pdf.save();
  return new Response(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="OnboardOps-Certificate-${verified.payload.id}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
