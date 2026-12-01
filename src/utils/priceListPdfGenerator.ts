import jsPDF from "jspdf";
import QRCode from "qrcode";
import { PriceListConfig, PriceListItem } from "../data/defaultPriceList";

/**
 * Generates an official, beautifully designed PDF for Fruti Go Price List
 * using jsPDF with full typography hierarchy, tables, brand colors, QR code and footer.
 */
export async function generatePriceListPdf(config: PriceListConfig): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm

  // Generate QR Code for frutigo.com.mx/listaprecios
  let qrDataUrl: string | null = null;
  try {
    qrDataUrl = await QRCode.toDataURL(config.website || "https://frutigo.com.mx/listaprecios", {
      margin: 1,
      width: 140,
      color: {
        dark: "#084C27",
        light: "#FFFFFF"
      }
    });
  } catch (e) {
    console.warn("Could not generate QR code:", e);
  }

  // Group items by category
  const categories: { [cat: string]: PriceListItem[] } = {};
  config.items.forEach((item) => {
    const cat = item.category || "General";
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(item);
  });

  let currentY = 14;

  const drawHeader = (isFirstPage: boolean) => {
    // Top Brand Gradient Bar
    doc.setFillColor(13, 122, 63); // #0D7A3F (Fruti Go Green)
    doc.rect(margin, currentY, contentWidth, isFirstPage ? 34 : 14, "F");

    // Gold Accent Stripe
    doc.setFillColor(250, 191, 8); // #FABF08 (Brand Yellow)
    doc.rect(margin, currentY + (isFirstPage ? 34 : 14), contentWidth, 2, "F");

    if (isFirstPage) {
      // Fruti Go Logo text / branding
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.text("FRUTI GO", margin + 6, currentY + 12);

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.text("INFRAESTRUCTURA LOGÍSTICA & ABASTECIMIENTO MAYORISTA", margin + 6, currentY + 18);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(250, 191, 8);
      doc.text("LISTA OFICIAL DE PRECIOS Y TARIFAS VIGENTES", margin + 6, currentY + 26);

      // Contact Info block on right side of header
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(240, 253, 244);
      const rightX = pageWidth - margin - 6;
      doc.text(`WhatsApp: +52 ${config.phone || "33 1709 3598"}`, rightX, currentY + 10, { align: "right" });
      doc.text(`Email: ${config.email || "frutigo33@gmail.com"}`, rightX, currentY + 15, { align: "right" });
      doc.text(`Web: frutigo.com.mx/listaprecios`, rightX, currentY + 20, { align: "right" });
      doc.text(`Zapopan & Guadalajara, Jalisco`, rightX, currentY + 25, { align: "right" });

      currentY += 42;

      // Metadata info box
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.4);
      doc.roundedRect(margin, currentY, contentWidth, 22, 2, 2, "FD");

      // Left column metadata
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("EDICIÓN Y VIGENCIA:", margin + 5, currentY + 6);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(config.edition || "Vigente 2026", margin + 45, currentY + 6);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42);
      doc.text("VALIDEZ:", margin + 5, currentY + 12);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      const validText = doc.splitTextToSize(config.validUntil || "Sujeto a oferta diaria en Mercado de Abastos.", contentWidth - 55);
      doc.text(validText, margin + 45, currentY + 12);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42);
      doc.text("DIRECCIÓN OFICIAL:", margin + 5, currentY + 18);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      doc.text(config.address || "San Rafael 2790, Col. El Campanario, Zapopan / GDL", margin + 45, currentY + 18);

      currentY += 27;
    } else {
      // Subsequent pages minimal header
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("FRUTI GO — LISTA OFICIAL DE PRECIOS", margin + 5, currentY + 9);
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.text(`frutigo.com.mx/listaprecios • WhatsApp: ${config.phone || "33 1709 3598"}`, pageWidth - margin - 5, currentY + 9, { align: "right" });

      currentY += 20;
    }
  };

  const drawFooter = (pageNum: number, totalPages: number) => {
    const footerY = pageHeight - 12;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, footerY - 2, pageWidth - margin, footerY - 2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Fruti Go Technologies • Zapopan y Guadalajara • Precios en MXN • Consulta actualizaciones en vivo en frutigo.com.mx/listaprecios",
      margin,
      footerY + 3
    );

    doc.text(`Página ${pageNum} de ${totalPages}`, pageWidth - margin, footerY + 3, { align: "right" });
  };

  // First page header
  drawHeader(true);

  // Column X offsets
  // Total width: 182mm
  // Clave: 18mm
  // Descripción: 76mm
  // Presentación: 32mm
  // Mayoreo: 28mm
  // Menudeo/Base: 28mm
  const colX = {
    code: margin + 3,
    desc: margin + 22,
    pres: margin + 98,
    wholesale: margin + 130,
    retail: margin + 158
  };

  const drawTableHeader = () => {
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, currentY, contentWidth, 7, "F");

    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text("CLAVE", colX.code, currentY + 5);
    doc.text("DESCRIPCIÓN / ESPECIFICACIÓN", colX.desc, currentY + 5);
    doc.text("PRESENTACIÓN", colX.pres, currentY + 5);
    doc.text("MAYOREO / TARIFA", colX.wholesale, currentY + 5);
    doc.text("MENUDEO / BASE", colX.retail, currentY + 5);

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.2);
    doc.line(margin, currentY + 7, margin + contentWidth, currentY + 7);

    currentY += 8;
  };

  // Loop through categories
  const categoryKeys = Object.keys(categories);
  for (let c = 0; c < categoryKeys.length; c++) {
    const catName = categoryKeys[c];
    const items = categories[catName];

    // Check if we need a new page for category title + header
    if (currentY > pageHeight - 45) {
      doc.addPage();
      currentY = 14;
      drawHeader(false);
    }

    // Category Title Banner
    doc.setFillColor(236, 253, 245); // light emerald
    doc.setDrawColor(16, 185, 129); // green border
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, currentY, contentWidth, 7.5, 1, 1, "FD");

    doc.setTextColor(6, 78, 59); // deep green
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(`▸ ${catName.toUpperCase()}`, margin + 4, currentY + 5.2);

    currentY += 9.5;
    drawTableHeader();

    // Rows
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const isAlt = i % 2 === 1;

      // Calculate row height based on description wrap
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      const descLines = doc.splitTextToSize(
        item.description ? `${item.name}\n${item.description}` : item.name,
        74
      );
      const rowHeight = Math.max(9, descLines.length * 3.6 + 3.5);

      // Check page break
      if (currentY + rowHeight > pageHeight - 30) {
        doc.addPage();
        currentY = 14;
        drawHeader(false);
        drawTableHeader();
      }

      // Zebra striping
      if (isAlt) {
        doc.setFillColor(248, 250, 252);
        doc.rect(margin, currentY, contentWidth, rowHeight, "F");
      }

      // Code
      doc.setTextColor(100, 116, 139);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(item.code || `FG-${String(i + 1).padStart(3, "0")}`, colX.code, currentY + 4.5);

      // Name & Description
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text(item.name, colX.desc, currentY + 4.2);

      if (item.description) {
        doc.setTextColor(100, 116, 139);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.8);
        const subLines = doc.splitTextToSize(item.description, 74);
        doc.text(subLines, colX.desc, currentY + 7.6);
      }

      // Presentation
      doc.setTextColor(51, 65, 85);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(item.presentation || item.unit || "N/A", colX.pres, currentY + 4.5);

      // Wholesale Price
      doc.setTextColor(13, 122, 63); // Brand green
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      const priceText = item.wholesalePrice > 0 ? `$${item.wholesalePrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN` : "GRATIS / 0%";
      doc.text(priceText, colX.wholesale, currentY + 4.5);

      // Retail Price
      doc.setTextColor(71, 85, 105);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      const retailText = item.retailPrice !== undefined && item.retailPrice > 0 
        ? `$${item.retailPrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })}` 
        : "—";
      doc.text(retailText, colX.retail, currentY + 4.5);

      // Bottom row divider
      doc.setDrawColor(241, 245, 249);
      doc.setLineWidth(0.15);
      doc.line(margin, currentY + rowHeight, margin + contentWidth, currentY + rowHeight);

      currentY += rowHeight;
    }

    currentY += 4;
  }

  // Commercial Notes & Conditions Block
  if (currentY > pageHeight - 55) {
    doc.addPage();
    currentY = 14;
    drawHeader(false);
  }

  // Commercial info box
  doc.setFillColor(254, 252, 232); // warm yellow tint
  doc.setDrawColor(250, 204, 21);
  doc.setLineWidth(0.4);
  const notesHeight = 28;
  doc.roundedRect(margin, currentY, contentWidth - 32, notesHeight, 2, 2, "FD");

  doc.setTextColor(113, 63, 18);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("CONDICIONES COMERCIALES Y ENTREGAS:", margin + 4, currentY + 5.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(74, 52, 20);
  const notesLines = doc.splitTextToSize(
    config.commercialNotes ||
      "• Precios en MXN sujetos a oferta diaria en Mercado de Abastos. • Facturación CFDI 4.0 disponible. • Pedidos y cotizaciones especiales vía WhatsApp al 33 1709 3598.",
    contentWidth - 40
  );
  doc.text(notesLines, margin + 4, currentY + 10.5);

  // QR Code on right side
  if (qrDataUrl) {
    try {
      const qrBoxX = pageWidth - margin - 28;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(qrBoxX, currentY, 28, notesHeight, 2, 2, "FD");
      doc.addImage(qrDataUrl, "PNG", qrBoxX + 2, currentY + 2, 24, 21);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      doc.setTextColor(13, 122, 63);
      doc.text("Escanear Lista Online", qrBoxX + 14, currentY + 25.5, { align: "center" });
    } catch (e) {
      console.warn("Could not render QR code in PDF:", e);
    }
  }

  // Draw footers on all pages
  const totalPages = (doc as any).internal.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawFooter(p, totalPages);
  }

  return doc;
}

/**
 * Convenience helper to trigger direct download in the browser
 */
export async function downloadPriceListPdf(config: PriceListConfig, filename: string = "Lista_de_Precios_Oficial_FrutiGo.pdf"): Promise<void> {
  const doc = await generatePriceListPdf(config);
  doc.save(filename);
}
