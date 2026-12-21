import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import { getCourse } from "@/lib/certify/courses";

export const dynamic = "force-dynamic";

const PAGE_WIDTH = 612; // Letter Portrait
const PAGE_HEIGHT = 792;
const MARGIN_X = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const BOTTOM_MARGIN = 54;

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2192/g, "->")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/\u2022/g, "*")
    .replace(/\u00B7/g, "|")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\xFF]/g, " ");
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const clean = sanitizePdfText(text).replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const course = getCourse(params.slug);
  if (!course) {
    return Response.json({ error: "Course not found." }, { status: 404 });
  }

  const pdf = await PDFDocument.create();
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdf.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdf.embedFont(StandardFonts.Courier);

  const navy = rgb(30 / 255, 58 / 255, 138 / 255);
  const blue = rgb(29 / 255, 78 / 255, 216 / 255);
  const ink = rgb(15 / 255, 23 / 255, 42 / 255);
  const soft = rgb(71 / 255, 85 / 255, 105 / 255);
  const line = rgb(226 / 255, 232 / 255, 240 / 255);
  const bgTint = rgb(248 / 255, 250 / 255, 252 / 255);

  const pages: PDFPage[] = [];
  let page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  pages.push(page);
  let y = PAGE_HEIGHT - 48;

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < BOTTOM_MARGIN) {
      page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      pages.push(page);
      y = PAGE_HEIGHT - 48;
      // Subtle running header on continuation pages
      page.drawText(
        sanitizePdfText(`OnboardOps Certify | ${course.title} - Study Guide`),
        { x: MARGIN_X, y: PAGE_HEIGHT - 30, size: 8.5, font: fontReg, color: soft }
      );
      page.drawLine({
        start: { x: MARGIN_X, y: PAGE_HEIGHT - 36 },
        end: { x: PAGE_WIDTH - MARGIN_X, y: PAGE_HEIGHT - 36 },
        thickness: 0.75,
        color: line,
      });
      y = PAGE_HEIGHT - 56;
    }
  };

  // Top Header Banner
  page.drawRectangle({
    x: 0,
    y: PAGE_HEIGHT - 96,
    width: PAGE_WIDTH,
    height: 96,
    color: navy,
  });
  page.drawText("ONBOARDOPS CERTIFY  |  OFFICIAL STUDY GUIDE", {
    x: MARGIN_X,
    y: PAGE_HEIGHT - 34,
    size: 9.5,
    font: fontBold,
    color: rgb(147 / 255, 197 / 255, 253 / 255),
  });
  page.drawText(sanitizePdfText(course.title), {
    x: MARGIN_X,
    y: PAGE_HEIGHT - 60,
    size: 20,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText(
    sanitizePdfText(
      `${course.category}  |  Standard: ${course.standardRef}`
    ),
    {
      x: MARGIN_X,
      y: PAGE_HEIGHT - 80,
      size: 9.5,
      font: fontReg,
      color: rgb(226 / 255, 232 / 255, 240 / 255),
    }
  );

  y = PAGE_HEIGHT - 120;

  // Quick Metadata Box
  page.drawRectangle({
    x: MARGIN_X,
    y: y - 40,
    width: CONTENT_WIDTH,
    height: 44,
    color: bgTint,
    borderColor: line,
    borderWidth: 1,
  });
  const metaText = sanitizePdfText(
    `Estimated Study Time: ~${course.durationMins} min   |   Passing Score: ${course.passPct}%   |   Validity: ${course.validYears} ${course.validYears === 1 ? "Year" : "Years"}   |   Questions: ${course.questions.length}`
  );
  page.drawText(metaText, {
    x: MARGIN_X + 12,
    y: y - 16,
    size: 9,
    font: fontBold,
    color: ink,
  });
  page.drawText(
    sanitizePdfText(`Key Focus: ${course.highlights.join("  |  ")}`),
    {
      x: MARGIN_X + 12,
      y: y - 31,
      size: 8.5,
      font: fontReg,
      color: soft,
    }
  );

  y -= 62;

  // Modules
  course.lessons.forEach((lesson, idx) => {
    const titleLines = wrapText(
      `Module ${idx + 1}: ${lesson.title}`,
      fontBold,
      12.5,
      CONTENT_WIDTH
    );
    const summaryLines = wrapText(lesson.summary, fontReg, 9.5, CONTENT_WIDTH);
    const headerHeight = titleLines.length * 16 + summaryLines.length * 13 + 14;
    ensureSpace(headerHeight + 24);

    // Module divider
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_WIDTH - MARGIN_X, y },
      thickness: 1,
      color: line,
    });
    y -= 16;

    for (const tLine of titleLines) {
      page.drawText(tLine, {
        x: MARGIN_X,
        y,
        size: 12.5,
        font: fontBold,
        color: blue,
      });
      y -= 16;
    }

    for (const sLine of summaryLines) {
      page.drawText(sLine, {
        x: MARGIN_X,
        y,
        size: 9.5,
        font: fontReg,
        color: soft,
      });
      y -= 13;
    }
    y -= 6;

    for (const point of lesson.points) {
      const pointLines = wrapText(point, fontReg, 9.5, CONTENT_WIDTH - 16);
      ensureSpace(pointLines.length * 13 + 6);

      pointLines.forEach((pLine, pIdx) => {
        if (pIdx === 0) {
          page.drawText("*", {
            x: MARGIN_X + 4,
            y,
            size: 10,
            font: fontBold,
            color: blue,
          });
        }
        page.drawText(pLine, {
          x: MARGIN_X + 16,
          y,
          size: 9.5,
          font: fontReg,
          color: ink,
        });
        y -= 13;
      });
      y -= 4;
    }

    y -= 10;
  });

  // Page Footers
  const totalPages = pages.length;
  pages.forEach((p, idx) => {
    p.drawLine({
      start: { x: MARGIN_X, y: 36 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: 36 },
      thickness: 0.75,
      color: line,
    });
    p.drawText(
      "OnboardOps Certify  |  100% Free Online Training  |  onboardops.org/certify",
      {
        x: MARGIN_X,
        y: 22,
        size: 8,
        font: fontReg,
        color: soft,
      }
    );
    const pageLabel = `Page ${idx + 1} of ${totalPages}`;
    const labelWidth = fontMono.widthOfTextAtSize(pageLabel, 8);
    p.drawText(pageLabel, {
      x: PAGE_WIDTH - MARGIN_X - labelWidth,
      y: 22,
      size: 8,
      font: fontMono,
      color: soft,
    });
  });

  const pdfBytes = await pdf.save();
  return new Response(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="OnboardOps-StudyGuide-${course.slug}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
