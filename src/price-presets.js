import { products } from './catalog-data.js';

// The workbook specifies centimetres for dimensions. Packaging and acrylic have different divisors.
export function getMeasuredAmounts({ kind, rate }, dimensions) {
  // Dimensions accept hundredths of a centimetre. Multiply in those units first
  // so an exact size at a catalogue threshold stays on the threshold.
  const scaledArea = Math.round(dimensions.width * 100) * Math.round(dimensions.height * 100);
  const areaCm2 = scaledArea / 10000;
  if (kind === 'fixedArea') return { areaCm2, unitPrice: rate };
  if (kind === 'box' || kind === 'acrylic') {
    const scaledVolume = scaledArea * Math.round(dimensions.depth * 100);
    const volumeCm3 = scaledVolume / 1000000;
    const divisor = kind === 'box' ? 10000 : 1000000;
    return { areaCm2, volumeCm3, unitPrice: scaledVolume * rate / (1000000 * divisor) };
  }
  let count = 1;
  if (kind === 'pad') count = 100;
  if (kind === 'folds') count = dimensions.folds;
  if (kind === 'pages') count = dimensions.pages;
  return { areaCm2, unitPrice: scaledArea * count * rate / 100000000 };
}

// Preset order is part of the saved cart format.
const specifications = {
  2: [
    { size: "9 × 5 cm", sizeAr: "9 × 5 سم", dimensions: { width: 9, height: 5 } },
    { size: "10 × 7 cm", sizeAr: "10 × 7 سم", dimensions: { width: 10, height: 7 } },
    { size: "15 × 10 cm", sizeAr: "15 × 10 سم", dimensions: { width: 15, height: 10 } },
  ],
  3: [
    { size: "Standard print", sizeAr: "طباعة بالمواصفات الأساسية" },
    { size: "Standard print", sizeAr: "طباعة بالمواصفات الأساسية" },
    { size: "Standard print", sizeAr: "طباعة بالمواصفات الأساسية" },
  ],
  4: [
    { size: "10 × 10 × 5 cm", sizeAr: "10 × 10 × 5 سم", dimensions: { width: 10, height: 10, depth: 5 } },
    { size: "15 × 12 × 6 cm", sizeAr: "15 × 12 × 6 سم", dimensions: { width: 15, height: 12, depth: 6 } },
    { size: "22 × 16 × 8 cm", sizeAr: "22 × 16 × 8 سم", dimensions: { width: 22, height: 16, depth: 8 } },
  ],
  5: [
    { size: "18 × 8 × 22 cm", sizeAr: "18 × 8 × 22 سم", dimensions: { width: 18, height: 8, depth: 22 } },
    { size: "24 × 10 × 30 cm", sizeAr: "24 × 10 × 30 سم", dimensions: { width: 24, height: 10, depth: 30 } },
    { size: "32 × 12 × 36 cm", sizeAr: "32 × 12 × 36 سم", dimensions: { width: 32, height: 12, depth: 36 } },
  ],
  6: [
    { size: "A6 closed · 1 fold", sizeAr: "A6 مطوي · طية واحدة", dimensions: { width: 10.5, height: 14.8, folds: 1 } },
    { size: "DL closed · 2 folds", sizeAr: "DL مطوي · طيتان", dimensions: { width: 9.9, height: 21, folds: 2 } },
    { size: "14 × 29.7 cm closed · 2 folds", sizeAr: "14 × 29.7 سم مطوي · طيتان", dimensions: { width: 14, height: 29.7, folds: 2 } },
  ],
  7: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  8: [
    { size: "A5 · 16 pages", sizeAr: "A5 · 16 صفحة", dimensions: { width: 14.8, height: 21, pages: 16 } },
    { size: "A5 · 24 pages", sizeAr: "A5 · 24 صفحة", dimensions: { width: 14.8, height: 21, pages: 24 } },
    { size: "A4 · 32 pages", sizeAr: "A4 · 32 صفحة", dimensions: { width: 21, height: 29.7, pages: 32 } },
  ],
  9: [
    { size: "A5 · 32 pages", sizeAr: "A5 · 32 صفحة", dimensions: { width: 14.8, height: 21, pages: 32 } },
    { size: "A5 · 64 pages", sizeAr: "A5 · 64 صفحة", dimensions: { width: 14.8, height: 21, pages: 64 } },
    { size: "A4 · 96 pages", sizeAr: "A4 · 96 صفحة", dimensions: { width: 21, height: 29.7, pages: 96 } },
  ],
  10: [
    { size: "A5 · 24 pages", sizeAr: "A5 · 24 صفحة", dimensions: { width: 14.8, height: 21, pages: 24 } },
    { size: "A5 · 48 pages", sizeAr: "A5 · 48 صفحة", dimensions: { width: 14.8, height: 21, pages: 48 } },
    { size: "A4 · 64 pages", sizeAr: "A4 · 64 صفحة", dimensions: { width: 21, height: 29.7, pages: 64 } },
  ],
  11: [
    { size: "Up to 50 sheets", sizeAr: "حتى 50 ورقة" },
    { size: "51–100 sheets", sizeAr: "51–100 ورقة" },
    { size: "More than 100 sheets", sizeAr: "أكثر من 100 ورقة", optionId: "more-than-100-sheets" },
  ],
  12: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  13: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  14: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  15: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  16: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  17: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  18: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  19: [
    { size: "A6", sizeAr: "A6", dimensions: { width: 10.5, height: 14.8 } },
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  20: [
    { size: "10 × 5 cm", sizeAr: "10 × 5 سم", dimensions: { width: 10, height: 5 } },
    { size: "12 × 6 cm", sizeAr: "12 × 6 سم", dimensions: { width: 12, height: 6 } },
    { size: "15 × 7 cm", sizeAr: "15 × 7 سم", dimensions: { width: 15, height: 7 } },
  ],
  21: [
    { size: "10 × 5 cm", sizeAr: "10 × 5 سم", dimensions: { width: 10, height: 5 } },
    { size: "12 × 6 cm", sizeAr: "12 × 6 سم", dimensions: { width: 12, height: 6 } },
    { size: "15 × 7 cm", sizeAr: "15 × 7 سم", dimensions: { width: 15, height: 7 } },
  ],
  22: [
    { size: "3 × 3 cm", sizeAr: "3 × 3 سم", dimensions: { width: 3, height: 3 } },
    { size: "5 × 5 cm", sizeAr: "5 × 5 سم", dimensions: { width: 5, height: 5 } },
    { size: "6 × 6 cm", sizeAr: "6 × 6 سم", dimensions: { width: 6, height: 6 } },
  ],
  23: [
    { size: "3 × 3 cm", sizeAr: "3 × 3 سم", dimensions: { width: 3, height: 3 } },
    { size: "5 × 5 cm", sizeAr: "5 × 5 سم", dimensions: { width: 5, height: 5 } },
    { size: "6 × 6 cm", sizeAr: "6 × 6 سم", dimensions: { width: 6, height: 6 } },
  ],
  24: [
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  25: [
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
  ],
  26: [
    { size: "100 × 60 cm", sizeAr: "100 × 60 سم", dimensions: { width: 100, height: 60 } },
    { size: "150 × 80 cm", sizeAr: "150 × 80 سم", dimensions: { width: 150, height: 80 } },
    { size: "200 × 100 cm", sizeAr: "200 × 100 سم", dimensions: { width: 200, height: 100 } },
  ],
  27: [
    { size: "100 × 60 cm", sizeAr: "100 × 60 سم", dimensions: { width: 100, height: 60 } },
    { size: "150 × 80 cm", sizeAr: "150 × 80 سم", dimensions: { width: 150, height: 80 } },
    { size: "200 × 100 cm", sizeAr: "200 × 100 سم", dimensions: { width: 200, height: 100 } },
  ],
  28: [
    { size: "50 × 150 cm", sizeAr: "50 × 150 سم" },
    { size: "85 × 200 cm", sizeAr: "85 × 200 سم", optionId: "medium-size" },
    { size: "100 × 200 cm", sizeAr: "100 × 200 سم", optionId: "large-size" },
  ],
  29: [
    { size: "30 × 40 cm", sizeAr: "30 × 40 سم", dimensions: { width: 30, height: 40 } },
    { size: "50 × 70 cm", sizeAr: "50 × 70 سم", dimensions: { width: 50, height: 70 } },
    { size: "70 × 100 cm", sizeAr: "70 × 100 سم", dimensions: { width: 70, height: 100 } },
  ],
  30: [
    { size: "40 × 30 cm", sizeAr: "40 × 30 سم", dimensions: { width: 40, height: 30 } },
    { size: "80 × 60 cm", sizeAr: "80 × 60 سم", dimensions: { width: 80, height: 60 } },
    { size: "120 × 80 cm", sizeAr: "120 × 80 سم", dimensions: { width: 120, height: 80 } },
  ],
  31: [
    { size: "30 × 20 cm", sizeAr: "30 × 20 سم", dimensions: { width: 30, height: 20 } },
    { size: "60 × 40 cm", sizeAr: "60 × 40 سم", dimensions: { width: 60, height: 40 } },
    { size: "100 × 60 cm", sizeAr: "100 × 60 سم", dimensions: { width: 100, height: 60 } },
  ],
  32: [
    { size: "40 × 30 cm", sizeAr: "40 × 30 سم", dimensions: { width: 40, height: 30 } },
    { size: "70 × 50 cm", sizeAr: "70 × 50 سم", dimensions: { width: 70, height: 50 } },
    { size: "100 × 70 cm", sizeAr: "100 × 70 سم", dimensions: { width: 100, height: 70 } },
  ],
  33: [
    { size: "40 × 30 cm", sizeAr: "40 × 30 سم", dimensions: { width: 40, height: 30 } },
    { size: "70 × 50 cm", sizeAr: "70 × 50 سم", dimensions: { width: 70, height: 50 } },
    { size: "100 × 70 cm", sizeAr: "100 × 70 سم", dimensions: { width: 100, height: 70 } },
  ],
  34: [
    { size: "40 × 30 cm", sizeAr: "40 × 30 سم", dimensions: { width: 40, height: 30 } },
    { size: "70 × 50 cm", sizeAr: "70 × 50 سم", dimensions: { width: 70, height: 50 } },
    { size: "100 × 70 cm", sizeAr: "100 × 70 سم", dimensions: { width: 100, height: 70 } },
  ],
  35: [
    { size: "40 × 30 cm", sizeAr: "40 × 30 سم", dimensions: { width: 40, height: 30 } },
    { size: "70 × 50 cm", sizeAr: "70 × 50 سم", dimensions: { width: 70, height: 50 } },
    { size: "100 × 70 cm", sizeAr: "100 × 70 سم", dimensions: { width: 100, height: 70 } },
  ],
  36: [
    { size: "60 × 40 cm", sizeAr: "60 × 40 سم", dimensions: { width: 60, height: 40 } },
    { size: "100 × 70 cm", sizeAr: "100 × 70 سم", dimensions: { width: 100, height: 70 } },
    { size: "150 × 100 cm", sizeAr: "150 × 100 سم", dimensions: { width: 150, height: 100 } },
  ],
  37: [
    { size: "40 × 60 cm", sizeAr: "40 × 60 سم", dimensions: { width: 40, height: 60 } },
    { size: "55 × 85 cm", sizeAr: "55 × 85 سم", dimensions: { width: 55, height: 85 } },
    { size: "70 × 110 cm", sizeAr: "70 × 110 سم", dimensions: { width: 70, height: 110 } },
  ],
  38: [
    { size: "40 × 60 cm", sizeAr: "40 × 60 سم", dimensions: { width: 40, height: 60 } },
    { size: "55 × 85 cm", sizeAr: "55 × 85 سم", dimensions: { width: 55, height: 85 } },
    { size: "70 × 110 cm", sizeAr: "70 × 110 سم", dimensions: { width: 70, height: 110 } },
  ],
  39: [
    { size: "40 × 60 cm", sizeAr: "40 × 60 سم", dimensions: { width: 40, height: 60 } },
    { size: "55 × 85 cm", sizeAr: "55 × 85 سم", dimensions: { width: 55, height: 85 } },
    { size: "70 × 110 cm", sizeAr: "70 × 110 سم", dimensions: { width: 70, height: 110 } },
  ],
  40: [
    { size: "40 × 60 cm", sizeAr: "40 × 60 سم", dimensions: { width: 40, height: 60 } },
    { size: "55 × 85 cm", sizeAr: "55 × 85 سم", dimensions: { width: 55, height: 85 } },
    { size: "70 × 110 cm", sizeAr: "70 × 110 سم", dimensions: { width: 70, height: 110 } },
  ],
  41: [
    { size: "15 × 5 cm · 3 mm", sizeAr: "15 × 5 سم · 3 مم", dimensions: { width: 15, height: 5, depth: 0.3 } },
    { size: "20 × 8 cm · 5 mm", sizeAr: "20 × 8 سم · 5 مم", dimensions: { width: 20, height: 8, depth: 0.5 } },
    { size: "25 × 9 cm · 8 mm", sizeAr: "25 × 9 سم · 8 مم", dimensions: { width: 25, height: 9, depth: 0.8 } },
  ],
  42: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  43: [
    { size: "15 × 15 cm flat", sizeAr: "15 × 15 سم قبل الطي", dimensions: { width: 15, height: 15 } },
    { size: "21 × 20 cm flat", sizeAr: "21 × 20 سم قبل الطي", dimensions: { width: 21, height: 20 } },
    { size: "29.7 × 21 cm flat", sizeAr: "29.7 × 21 سم قبل الطي", dimensions: { width: 29.7, height: 21 } },
  ],
  44: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  45: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  46: [
    { size: "Cup size 7", sizeAr: "مقاس كوب 7", optionId: "cup-size-7" },
    { size: "Cup size 9", sizeAr: "مقاس كوب 9", optionId: "cup-size-9" },
    { size: "Cup size 12", sizeAr: "مقاس كوب 12", optionId: "cup-size-12" },
  ],
  47: [
    { size: "Cup size 7", sizeAr: "مقاس كوب 7", optionId: "cup-size-7" },
    { size: "Cup size 9", sizeAr: "مقاس كوب 9", optionId: "cup-size-9" },
    { size: "Cup size 12", sizeAr: "مقاس كوب 12", optionId: "cup-size-12" },
  ],
  48: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  49: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  50: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  51: [
    { size: "A5 · Single-sided", sizeAr: "A5 · وجه واحد", dimensions: { width: 14.8, height: 21, pages: 1 } },
    { size: "A4 · Single-sided", sizeAr: "A4 · وجه واحد", dimensions: { width: 21, height: 29.7, pages: 1 } },
    { size: "A3 · Single-sided", sizeAr: "A3 · وجه واحد", dimensions: { width: 29.7, height: 42, pages: 1 } },
  ],
  52: [
    { size: "A5 · Single-sided", sizeAr: "A5 · وجه واحد", dimensions: { width: 14.8, height: 21, pages: 1 } },
    { size: "A4 · Single-sided", sizeAr: "A4 · وجه واحد", dimensions: { width: 21, height: 29.7, pages: 1 } },
    { size: "A3 · Single-sided", sizeAr: "A3 · وجه واحد", dimensions: { width: 29.7, height: 42, pages: 1 } },
  ],
  53: [
    { size: "A5 · Single-sided", sizeAr: "A5 · وجه واحد", dimensions: { width: 14.8, height: 21, pages: 1 } },
    { size: "A4 · Single-sided", sizeAr: "A4 · وجه واحد", dimensions: { width: 21, height: 29.7, pages: 1 } },
    { size: "A3 · Single-sided", sizeAr: "A3 · وجه واحد", dimensions: { width: 29.7, height: 42, pages: 1 } },
  ],
  54: [
    { size: "A5 · Single-sided", sizeAr: "A5 · وجه واحد", dimensions: { width: 14.8, height: 21, pages: 1 } },
    { size: "A4 · Single-sided", sizeAr: "A4 · وجه واحد", dimensions: { width: 21, height: 29.7, pages: 1 } },
    { size: "A3 · Single-sided", sizeAr: "A3 · وجه واحد", dimensions: { width: 29.7, height: 42, pages: 1 } },
  ],
  55: [
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
  ],
  56: [
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
    { size: "Front print service", sizeAr: "خدمة طباعة الوجه الأمامي" },
  ],
  57: [
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
  ],
  58: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  59: [
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
  ],
  60: [
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
    { size: "Printing service", sizeAr: "خدمة الطباعة" },
  ],
  63: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  64: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  65: [
    { size: "15 × 20 cm · 5 mm", sizeAr: "15 × 20 سم · 5 مم", dimensions: { width: 15, height: 20, depth: 0.5 } },
    { size: "20 × 25 cm · 8 mm", sizeAr: "20 × 25 سم · 8 مم", dimensions: { width: 20, height: 25, depth: 0.8 } },
    { size: "25 × 30 cm · 10 mm", sizeAr: "25 × 30 سم · 10 مم", dimensions: { width: 25, height: 30, depth: 1 } },
  ],
  67: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  69: [
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
    { size: "Standard model", sizeAr: "النموذج الأساسي" },
  ],
  71: [
    { size: "Digital design", sizeAr: "تصميم رقمي" },
    { size: "Digital design", sizeAr: "تصميم رقمي" },
    { size: "Digital design", sizeAr: "تصميم رقمي" },
  ],
  72: [
    { size: "A5", sizeAr: "A5", dimensions: { width: 14.8, height: 21 } },
    { size: "A4", sizeAr: "A4", dimensions: { width: 21, height: 29.7 } },
    { size: "A3", sizeAr: "A3", dimensions: { width: 29.7, height: 42 } },
  ],
  73: [
    { size: "6 × 6 cm", sizeAr: "6 × 6 سم", dimensions: { width: 6, height: 6 } },
    { size: "10 × 10 cm", sizeAr: "10 × 10 سم", dimensions: { width: 10, height: 10 } },
    { size: "10 × 15 cm", sizeAr: "10 × 15 سم", dimensions: { width: 10, height: 15 } },
  ],
};

function pricedPresets(product) {
  return specifications[product.row].map(preset => {
    if (preset.dimensions) {
      const measured = { ...preset, ...getMeasuredAmounts(product.measurePricing, preset.dimensions) };
      if (/^(?:A\d+|DL)\b/.test(preset.size)) {
        const sides = `${preset.dimensions.width} × ${preset.dimensions.height}`;
        measured.size += ` · ${sides} cm`;
        measured.sizeAr += ` · ${sides} سم`;
      }
      return measured;
    }
    const basePrice = product.piecePrice ?? product.measurePricing.rate;
    if (!preset.optionId) return { ...preset, unitPrice: basePrice };
    const { multiplier } = product.options.find(item => item.id === preset.optionId);
    const unitPrice = Math.round(basePrice * 100) * Math.round(multiplier * 100) / 10000;
    return { ...preset, unitPrice };
  });
}

export const pricePresets = Object.fromEntries(products.map(product => [product.row, pricedPresets(product)]));
