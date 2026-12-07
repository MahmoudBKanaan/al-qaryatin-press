// Retail catalogue rows keep distinct identities even when two products share a code.
export const products = [
  {
    "id": "custom-paper-cards",
    "row": 2,
    "code": "A0001",
    "name": "Custom paper cards",
    "nameAr": "كروت مخصصة",
    "category": "print",
    "catalogCategory": "Paper cards",
    "type": "Paper sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 25
    },
    "minimum": 100,
    "maximum": 100000,
    "maximumStandardAreaCm2": 600,
    "lowerThreshold": 20,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Print-grade cardstock.",
    "materialAr": "ورق مقوّى مخصّص للطباعة.",
    "description": "Print your own thank-you cards, gift cards or invitations on cardstock, with artwork on one or both sides.",
    "descriptionAr": "اطبع بطاقات شكر أو كروت هدايا أو دعوات بتصميمك على ورق مقوّى، مع اختيار الطباعة على وجه واحد أو وجهين.",
    "specifications": "Cut to the approved size and printed on one or both sides as requested, on 350 gsm cardstock, with or without gloss or matte lamination.",
    "specificationsAr": "قصّ البطاقات بالمقاس المعتمد وطباعتها على وجه واحد أو وجهين حسب الطلب، على ورق مقوّى بوزن 350 غرامًا للمتر المربّع، مع تغليف سطحي لامع أو مطفأ أو بدونه.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Card length",
      "Card width",
      "Number of cards",
      "Lamination choice: none, gloss or matte",
      "Rounded or sharp corners",
      "Single-sided or double-sided printing",
      "Custom contour cutting or straight cutting"
    ],
    "intakeAr": [
      "طول البطاقة",
      "عرض البطاقة",
      "عدد البطاقات",
      "التغليف السطحي: بدون تغليف أو تغليف لامع أو مطفأ",
      "زوايا مدوّرة أو حادّة",
      "الطباعة على وجه واحد أو وجهين",
      "قصّ حسب الشكل المخصّص أو قصّ مستقيم"
    ],
    "image": "./media/product-2-v2.webp",
    "options": [
      {
        "id": "double-sided-printing",
        "label": "Double-sided printing",
        "labelAr": "طباعة على وجهين",
        "multiplier": 2
      },
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "business-cards",
    "row": 3,
    "code": "A0002",
    "name": "Business cards",
    "nameAr": "كرت شخصي",
    "category": "print",
    "catalogCategory": "Paper cards",
    "type": "Paper sheet",
    "available": true,
    "measurePricing": {
      "kind": "fixedArea",
      "rate": 0.2
    },
    "minimum": 500,
    "maximum": 100000,
    "maximumStandardAreaCm2": 300,
    "lowerThreshold": "NA",
    "smallOrderValue": "NA",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Print-grade cardstock.",
    "materialAr": "ورق مقوّى مخصّص للطباعة.",
    "description": "Introduce yourself with a printed calling card that carries your name, job title, company logo and contact details.",
    "descriptionAr": "كروت عمل تحمل الاسم والمسمّى الوظيفي وبيانات التواصل. يمكنك إضافة شعار الشركة إلى بطاقات الأعمال التي توزّعها في الاجتماعات.",
    "specifications": "Print the details and logo and cut the cards to the approved size.",
    "specificationsAr": "طباعة البيانات والشعار وقصّ البطاقات بالمقاس المعتمد.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Gloss or matte lamination",
      "Rounded or sharp corners"
    ],
    "intakeAr": [
      "تغليف سطحي لامع أو مطفأ",
      "زوايا مدوّرة أو حادّة"
    ],
    "image": "./media/product-3-v2.webp",
    "options": []
  },
  {
    "id": "paper-boxes",
    "row": 4,
    "code": "A0003",
    "name": "Paper boxes",
    "nameAr": "علب ورقية",
    "category": "packaging",
    "catalogCategory": "Paper packaging",
    "type": "Box",
    "available": true,
    "measurePricing": {
      "kind": "box",
      "rate": 13
    },
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": "NA",
    "smallOrderValue": "NA",
    "turnaround": "3 to 5 days",
    "turnaroundAr": "3 إلى 5 أيام",
    "material": "Folding carton board suited to the packaging type.",
    "materialAr": "ورق مقوّى قابل للطي ومناسب لنوع العبوة.",
    "description": "A folding carton holds the product and carries the shop’s artwork. The board is printed, cut and creased to the approved box shape.",
    "descriptionAr": "علب تغليف مطبوعة من الكرتون القابل للطي، تحمل تصميم المتجر وتُجهّز على مقاس المنتج.",
    "specifications": "Print, cut and crease the fold lines according to the approved box dieline.",
    "specificationsAr": "الطباعة والقصّ وتخديد خطوط الطي وفق قالب قصّ العلبة المعتمد.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Item height",
      "Quantity",
      "Lamination choice: none, gloss or matte",
      "Outside-only printing or printing on both outside and inside"
    ],
    "intakeAr": [
      "طول العلبة",
      "عرض العلبة",
      "ارتفاع العلبة",
      "الكمية",
      "التغليف السطحي: بدون تغليف أو تغليف لامع أو مطفأ",
      "الطباعة على السطح الخارجي فقط أو على السطحين الخارجي والداخلي"
    ],
    "image": "./media/product-4.webp",
    "options": [
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      }
    ]
  },
  {
    "id": "paper-bags",
    "row": 5,
    "code": "A0004",
    "name": "Paper bags",
    "nameAr": "أكياس ورقية",
    "category": "packaging",
    "catalogCategory": "Paper packaging",
    "type": "Bag",
    "available": true,
    "measurePricing": {
      "kind": "box",
      "rate": 10
    },
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": "NA",
    "smallOrderValue": "NA",
    "turnaround": "3 to 5 days",
    "turnaroundAr": "3 إلى 5 أيام",
    "material": "Kraft paper or coated paper, as requested.",
    "materialAr": "ورق كرافت أو ورق مطلي حسب الطلب.",
    "description": "Paper shopping bags printed with your shop’s logo, made from kraft or coated paper with the handle selected for your order.",
    "descriptionAr": "أكياس تسوّق ورقية مطبوعة بشعار متجرك، من ورق الكرافت أو الورق المطلي مع اختيار نوع المقبض.",
    "specifications": "Print and assemble the bag in the agreed size and with the agreed handle type.",
    "specificationsAr": "طباعة الكيس وتجميعه بالمقاس ونوع المقبض المتفق عليهما.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Item height",
      "Quantity",
      "Silver or gold foil stamping",
      "Lamination choice: none, gloss or matte"
    ],
    "intakeAr": [
      "طول الكيس",
      "عرض الكيس",
      "ارتفاع الكيس",
      "الكمية",
      "ختم برقائق فضية أو ذهبية",
      "التغليف السطحي: بدون تغليف أو تغليف لامع أو مطفأ"
    ],
    "image": "./media/product-5-v2.webp",
    "options": [
      {
        "id": "inside-printing",
        "label": "Inside printing",
        "labelAr": "طباعة داخلية",
        "multiplier": 1.2
      },
      {
        "id": "foil-stamping",
        "label": "Foil stamping",
        "labelAr": "طباعة بالفويل",
        "multiplier": 1.2
      }
    ]
  },
  {
    "id": "folded-leaflets",
    "row": 6,
    "code": "A0005",
    "name": "Folded leaflets",
    "nameAr": "مطويات",
    "category": "print",
    "catalogCategory": "Marketing print",
    "type": "Paper sheet",
    "available": true,
    "measurePricing": {
      "kind": "folds",
      "rate": 13
    },
    "minimum": 1000,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Coated or uncoated paper suitable for folding.",
    "materialAr": "ورق مطلي أو غير مطلي مناسب للطي.",
    "description": "A folded brochure opens panel by panel. Use the folds to guide readers through services, instructions or an event programme.",
    "descriptionAr": "مطوية تعريفية تُقرأ قسمًا بعد آخر عند فتح طيّاتها، لعرض خدمات المنشأة أو شرح خطوات أو تقديم برنامج فعالية.",
    "specifications": "Print, cut and fold according to the number and direction of folds in the design.",
    "specificationsAr": "الطباعة والقصّ والطي وفق عدد الطيّات واتجاهها في التصميم.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Number of folds",
      "Quantity",
      "Lamination choice: none, gloss or matte"
    ],
    "intakeAr": [
      "طول المطوية",
      "عرض المطوية",
      "عدد الطيّات",
      "الكمية",
      "التغليف السطحي: بدون تغليف أو تغليف لامع أو مطفأ"
    ],
    "image": "./media/product-6.webp",
    "options": [
      {
        "id": "double-sided-printing",
        "label": "Double-sided printing",
        "labelAr": "طباعة على وجهين",
        "multiplier": 2
      },
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      },
      {
        "id": "number-of-folds",
        "label": "Number of folds",
        "labelAr": "عدد الطيات",
        "multiplier": null
      }
    ]
  },
  {
    "id": "brochures-and-flyers",
    "row": 7,
    "code": "A0006",
    "name": "Brochures and flyers",
    "nameAr": "بروشورات",
    "category": "print",
    "catalogCategory": "Marketing print",
    "type": "Paper sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 13
    },
    "minimum": 1000,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Coated or uncoated printing paper.",
    "materialAr": "ورق طباعة مطلي أو غير مطلي.",
    "description": "Hand out a printed flyer to introduce a service or showcase a product range. The design can fill one side of the leaflet or both.",
    "descriptionAr": "نشرة دعائية مطبوعة توزّعها على العملاء للتعريف بخدمة أو مجموعة منتجات. يمكن طباعة البروشور على وجه واحد أو وجهين.",
    "specifications": "Print and cut to the approved size, with the number of printed sides determined by the design.",
    "specificationsAr": "الطباعة والقصّ بالمقاس المعتمد، ويحدّد التصميم عدد أوجه الطباعة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "Lamination choice: none, gloss or matte"
    ],
    "intakeAr": [
      "طول النشرة",
      "عرض النشرة",
      "الكمية",
      "التغليف السطحي: بدون تغليف أو تغليف لامع أو مطفأ"
    ],
    "image": "./media/product-7-v2.webp",
    "options": [
      {
        "id": "double-sided-printing",
        "label": "Double-sided printing",
        "labelAr": "طباعة على وجهين",
        "multiplier": 2
      },
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "magazines",
    "row": 8,
    "code": "A0007",
    "name": "Magazines",
    "nameAr": "مجلات",
    "category": "print",
    "catalogCategory": "Books and magazines",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 13
    },
    "minimum": 50,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": 5,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Interior paper and cover paper, as requested.",
    "materialAr": "ورق للصفحات الداخلية وورق للغلاف حسب الطلب.",
    "description": "A printed magazine combining articles and images in a bound copy.",
    "descriptionAr": "مجلة مطبوعة تجمع المقالات والصور في نسخة مجلّدة.",
    "specifications": "Print the cover and interior pages, collate them and bind them according to the approved specifications.",
    "specificationsAr": "طباعة الغلاف والصفحات الداخلية وترتيبها وتجليدها وفق المواصفات المعتمدة.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "Item length",
      "Item width",
      "Magazine page count",
      "Number of copies",
      "Gloss or matte cover lamination",
      "Deluxe binding or magazine binding"
    ],
    "intakeAr": [
      "طول المجلة",
      "عرض المجلة",
      "عدد صفحات المجلة",
      "عدد النسخ",
      "تغليف لامع أو مطفأ للغلاف",
      "تجليد فاخر أو تجليد المجلات"
    ],
    "image": "./media/product-8-v2.webp",
    "options": []
  },
  {
    "id": "black-and-white-books",
    "row": 9,
    "code": "A0008",
    "name": "Black and white books",
    "nameAr": "كتب أسود",
    "category": "print",
    "catalogCategory": "Books and magazines",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 2
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Uncoated interior paper and a cover as requested.",
    "materialAr": "ورق داخلي غير مطلي وغلاف حسب الطلب.",
    "description": "A bound book with black and white interior pages.",
    "descriptionAr": "كتاب مجلّد بصفحات داخلية مطبوعة بالأبيض والأسود.",
    "specifications": "Print the body in black, collate the pages and attach the cover using the agreed binding.",
    "specificationsAr": "طباعة المتن بالحبر الأسود وترتيب الصفحات وتثبيت الغلاف بطريقة التجليد المتفق عليها.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "Item length",
      "Item width",
      "Page count",
      "Number of copies",
      "Stapling or metal wire binding"
    ],
    "intakeAr": [
      "طول الكتاب",
      "عرض الكتاب",
      "عدد الصفحات",
      "عدد النسخ",
      "التدبيس أو التجليد بسلك معدني"
    ],
    "image": "./media/product-9-v2.webp",
    "options": [
      {
        "id": "metal-wire-binding",
        "label": "Metal wire binding",
        "labelAr": "تسليك معدني",
        "multiplier": null,
        "productId": "metal-wire-binding"
      }
    ]
  },
  {
    "id": "colour-books",
    "row": 10,
    "code": "A0009",
    "name": "Colour books",
    "nameAr": "كتب ملون",
    "category": "print",
    "catalogCategory": "Books and magazines",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 10
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Interior paper suitable for colour printing and cover paper.",
    "materialAr": "ورق داخلي مناسب للطباعة بالألوان وورق للغلاف.",
    "description": "A bound book with colour interior pages for text, photographs and illustrations.",
    "descriptionAr": "كتاب مجلّد بصفحات داخلية ملوّنة للنصوص والصور الفوتوغرافية والرسوم التوضيحية.",
    "specifications": "Print the body in colour, collate the pages and attach the cover using the agreed binding.",
    "specificationsAr": "طباعة المتن بالألوان وترتيب الصفحات وتثبيت الغلاف بطريقة التجليد المتفق عليها.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "Item length",
      "Item width",
      "Page count",
      "Number of copies",
      "Stapling or metal wire binding"
    ],
    "intakeAr": [
      "طول الكتاب",
      "عرض الكتاب",
      "عدد الصفحات",
      "عدد النسخ",
      "التدبيس أو التجليد بسلك معدني"
    ],
    "image": "./media/product-10.webp",
    "options": [
      {
        "id": "metal-wire-binding",
        "label": "Metal wire binding",
        "labelAr": "تسليك معدني",
        "multiplier": null,
        "productId": "metal-wire-binding"
      }
    ]
  },
  {
    "id": "metal-wire-binding",
    "row": 11,
    "code": "A0010",
    "name": "Metal wire binding",
    "nameAr": "تسليك معدني",
    "category": "services",
    "catalogCategory": "Binding and finishing",
    "type": "Service",
    "available": true,
    "piecePrice": 5,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Metal binding wire.",
    "materialAr": "سلك معدني للتجليد.",
    "description": "Wire binding holds printed sheets together along one edge, so reports and booklets lie flat while the pages turn.",
    "descriptionAr": "تجليد بالسلك المعدني يجمع صفحات التقارير والكتيّبات من طرف واحد، فيسهل تقليبها وفتحها بشكل مسطّح.",
    "specifications": "Punch the edge and fit a wire appropriate for the thickness of the sheet stack.",
    "specificationsAr": "تثقيب حافة الأوراق وتركيب سلك مناسب لسماكة رزمة الأوراق.",
    "requirements": "-",
    "requirementsAr": "-",
    "intake": [
      "Number of sheets in the book"
    ],
    "intakeAr": [
      "عدد أوراق الكتاب"
    ],
    "image": "./media/product-11.webp",
    "options": [
      {
        "id": "more-than-100-sheets",
        "label": "More than 100 sheets",
        "labelAr": "أكثر من 100 ورقة",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "round-badges",
    "row": 12,
    "code": "A0011",
    "name": "Round badges",
    "nameAr": "بروش دائري",
    "category": "gifts",
    "catalogCategory": "Badges and pins",
    "type": "Badge",
    "available": true,
    "piecePrice": 20,
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": 1,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Round base, pin and printed face.",
    "materialAr": "قاعدة دائرية ودبوس وواجهة مطبوعة.",
    "description": "Wear a round button badge on clothing to show a logo or a short phrase at an event.",
    "descriptionAr": "بروش دائري يُثبّت على الملابس لعرض شعار الفعالية أو عبارة قصيرة.",
    "specifications": "Print the circular face and assemble it with the base and pin.",
    "specificationsAr": "طباعة الواجهة الدائرية وتجميعها مع القاعدة والدبوس.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [],
    "intakeAr": [],
    "image": "./media/product-12.webp",
    "options": []
  },
  {
    "id": "metal-badges",
    "row": 13,
    "code": "A0012",
    "name": "Metal badges",
    "nameAr": "بروش معدني",
    "category": "gifts",
    "catalogCategory": "Badges and pins",
    "type": "Badge",
    "available": true,
    "piecePrice": 25,
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": 1,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Metal with a rear fastener.",
    "materialAr": "معدن مع مشبك تثبيت خلفي.",
    "description": "A metal lapel badge displays an organisation’s logo or an event emblem. A fastener on the back secures it to clothing.",
    "descriptionAr": "دبوس معدني للملابس يحمل شعار المنشأة أو رمز الفعالية، ويُثبّت من الخلف.",
    "specifications": "Apply the logo to the face and fit the rear fastener according to the selected model.",
    "specificationsAr": "وضع الشعار على الواجهة وتركيب مشبك التثبيت الخلفي بحسب النموذج المختار.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Gold or silver colour",
      "Pin or magnetic rear fastener"
    ],
    "intakeAr": [
      "لون ذهبي أو فضي",
      "تثبيت خلفي بدبوس أو بمغناطيس"
    ],
    "image": "./media/product-13-v2.webp",
    "options": []
  },
  {
    "id": "acrylic-badges",
    "row": 14,
    "code": "A0013",
    "name": "Acrylic badges",
    "nameAr": "بروش كريليك",
    "category": "gifts",
    "catalogCategory": "Badges and pins",
    "type": "Badge",
    "available": true,
    "piecePrice": 25,
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": 2,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Acrylic sheet with a rear fastener.",
    "materialAr": "لوح أكريليك مع مشبك تثبيت خلفي.",
    "description": "An acrylic badge cut to the approved logo or illustration shape.",
    "descriptionAr": "شارة من الأكريليك تُقصّ على هيئة الشعار أو الرسم المعتمد.",
    "specifications": "Cut the shape, apply the design to the face and fit the rear fastener.",
    "specificationsAr": "قصّ الشكل ووضع التصميم على الواجهة وتركيب مشبك التثبيت الخلفي.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Front or rear printing",
      "Black or white acrylic"
    ],
    "intakeAr": [
      "الطباعة على الوجه الأمامي أو الخلفي",
      "أكريليك أسود أو أبيض"
    ],
    "image": "./media/product-14.webp",
    "options": []
  },
  {
    "id": "payment-voucher-books",
    "row": 15,
    "code": "A0014",
    "name": "Payment voucher books",
    "nameAr": "دفتر سند صرف",
    "category": "stationery",
    "catalogCategory": "Business books and forms",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 4.5
    },
    "minimum": 6,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1400,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Ordinary paper or carbonless copy paper (NCR).",
    "materialAr": "ورق عادي أو ورق نسخ ذاتي من دون كربون.",
    "description": "Payment voucher pads record each outgoing payment, who received it, the amount and the reason for paying.",
    "descriptionAr": "دفاتر سندات صرف يُسجَّل فيها اسم المستفيد والمبلغ المدفوع وسبب الصرف.",
    "specifications": "Print the form and assemble vouchers into books with the approved number of copies.",
    "specificationsAr": "طباعة النموذج وتجميع السندات في دفاتر بعدد النسخ المعتمد.",
    "requirements": "Commercial registration, mobile number, tax number and address",
    "requirementsAr": "السجل التجاري ورقم الجوال والرقم الضريبي والعنوان",
    "intake": [
      "Book length",
      "Book width",
      "Number of books",
      "Commercial registration number",
      "Mobile number",
      "Address",
      "Tax number if applicable",
      "Establishment or company name",
      "Original only, original plus one copy, or original plus two copies",
      "Starting serial number: 1 or another number"
    ],
    "intakeAr": [
      "طول الدفتر",
      "عرض الدفتر",
      "عدد الدفاتر",
      "رقم السجل التجاري",
      "رقم الجوال",
      "العنوان",
      "الرقم الضريبي إن وجد",
      "اسم المنشأة أو الشركة",
      "الأصل فقط أو الأصل مع نسخة أو الأصل مع نسختين",
      "بداية الترقيم التسلسلي: 1 أو رقم آخر"
    ],
    "image": "./media/product-15-v2.webp",
    "options": [
      {
        "id": "original-plus-two-copies",
        "label": "Original plus two copies",
        "labelAr": "أصل وصورتان",
        "multiplier": 1.2
      }
    ]
  },
  {
    "id": "receipt-voucher-books",
    "row": 16,
    "code": "A0015",
    "name": "Receipt voucher books",
    "nameAr": "دفتر  سند قبض",
    "category": "stationery",
    "catalogCategory": "Business books and forms",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 4.5
    },
    "minimum": 6,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1400,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Ordinary paper or carbonless copy paper (NCR).",
    "materialAr": "ورق عادي أو ورق نسخ ذاتي من دون كربون.",
    "description": "Receipt pads record incoming payments, with fields for the payer’s name, the amount received and the payment method.",
    "descriptionAr": "دفاتر سندات قبض لتوثيق استلام المبالغ، فيها خانات لاسم الدافع والمبلغ المقبوض وطريقة الدفع.",
    "specifications": "Print the form and assemble vouchers into books with the approved number of copies.",
    "specificationsAr": "طباعة النموذج وتجميع السندات في دفاتر بعدد النسخ المعتمد.",
    "requirements": "Commercial registration, mobile number, tax number and address",
    "requirementsAr": "السجل التجاري ورقم الجوال والرقم الضريبي والعنوان",
    "intake": [
      "Book length",
      "Book width",
      "Number of books",
      "Commercial registration number",
      "Mobile number",
      "Address",
      "Tax number if applicable",
      "Establishment or company name",
      "Original only, original plus one copy, or original plus two copies",
      "Starting serial number: 1 or another number"
    ],
    "intakeAr": [
      "طول الدفتر",
      "عرض الدفتر",
      "عدد الدفاتر",
      "رقم السجل التجاري",
      "رقم الجوال",
      "العنوان",
      "الرقم الضريبي إن وجد",
      "اسم المنشأة أو الشركة",
      "الأصل فقط أو الأصل مع نسخة أو الأصل مع نسختين",
      "بداية الترقيم التسلسلي: 1 أو رقم آخر"
    ],
    "image": "./media/product-16-v2.webp",
    "options": [
      {
        "id": "original-plus-two-copies",
        "label": "Original plus two copies",
        "labelAr": "أصل وصورتان",
        "multiplier": 1.2
      }
    ]
  },
  {
    "id": "invoice-books",
    "row": 17,
    "code": "A0016",
    "name": "Invoice books",
    "nameAr": "دفتر  فاتورة",
    "category": "stationery",
    "catalogCategory": "Business books and forms",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 4.5
    },
    "minimum": 6,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1400,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Ordinary paper or carbonless copy paper (NCR).",
    "materialAr": "ورق عادي أو ورق نسخ ذاتي من دون كربون.",
    "description": "Printed invoice pads group sales forms into a book, with spaces for the customer’s details, line items, quantities and amounts.",
    "descriptionAr": "دفاتر فواتير مبيعات مطبوعة تجمع نماذج الفاتورة في دفتر، مع خانات لبيانات العميل والأصناف والكميات والمبالغ.",
    "specifications": "Print the invoice fields and assemble the forms into books with the approved number of copies.",
    "specificationsAr": "طباعة خانات الفاتورة وتجميع النماذج في دفاتر بعدد النسخ المعتمد.",
    "requirements": "Commercial registration, mobile number, tax number and address",
    "requirementsAr": "السجل التجاري ورقم الجوال والرقم الضريبي والعنوان",
    "intake": [
      "Book length",
      "Book width",
      "Number of books",
      "Commercial registration number",
      "Mobile number",
      "Address",
      "Tax number if applicable",
      "Establishment or company name",
      "Original only, original plus one copy, or original plus two copies",
      "Starting serial number: 1 or another number"
    ],
    "intakeAr": [
      "طول الدفتر",
      "عرض الدفتر",
      "عدد الدفاتر",
      "رقم السجل التجاري",
      "رقم الجوال",
      "العنوان",
      "الرقم الضريبي إن وجد",
      "اسم المنشأة أو الشركة",
      "الأصل فقط أو الأصل مع نسخة أو الأصل مع نسختين",
      "بداية الترقيم التسلسلي: 1 أو رقم آخر"
    ],
    "image": "./media/product-17-v2.webp",
    "options": [
      {
        "id": "original-plus-two-copies",
        "label": "Original plus two copies",
        "labelAr": "أصل وصورتان",
        "multiplier": 1.2
      }
    ]
  },
  {
    "id": "commercial-contract-books",
    "row": 18,
    "code": "A0017",
    "name": "Commercial contract books",
    "nameAr": "دفتر  عقد تجاري",
    "category": "stationery",
    "catalogCategory": "Business books and forms",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 4.5
    },
    "minimum": 6,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1400,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Ordinary paper or carbonless copy paper (NCR).",
    "materialAr": "ورق عادي أو ورق نسخ ذاتي من دون كربون.",
    "description": "Contract books printed with the customer's text and fields for the parties' details and signatures.",
    "descriptionAr": "دفاتر عقود مطبوعة بالنص الذي يقدّمه العميل مع خانات لبيانات الأطراف وتوقيعاتهم.",
    "specifications": "Print the approved text, arrange each contract's pages and assemble them into books.",
    "specificationsAr": "طباعة النص المعتمد وترتيب صفحات كل عقد وتجميعها في دفاتر.",
    "requirements": "Commercial registration, mobile number, tax number and address",
    "requirementsAr": "السجل التجاري ورقم الجوال والرقم الضريبي والعنوان",
    "intake": [
      "Book length",
      "Book width",
      "Number of books",
      "Commercial registration number",
      "Mobile number",
      "Address",
      "Tax number if applicable",
      "Establishment or company name",
      "Original only, original plus one copy, or original plus two copies",
      "Starting serial number: 1 or another number"
    ],
    "intakeAr": [
      "طول الدفتر",
      "عرض الدفتر",
      "عدد الدفاتر",
      "رقم السجل التجاري",
      "رقم الجوال",
      "العنوان",
      "الرقم الضريبي إن وجد",
      "اسم المنشأة أو الشركة",
      "الأصل فقط أو الأصل مع نسخة أو الأصل مع نسختين",
      "بداية الترقيم التسلسلي: 1 أو رقم آخر"
    ],
    "image": "./media/product-18-v2.webp",
    "options": [
      {
        "id": "original-plus-two-copies",
        "label": "Original plus two copies",
        "labelAr": "أصل وصورتان",
        "multiplier": 1.2
      }
    ]
  },
  {
    "id": "company-letterhead-pads",
    "row": 19,
    "code": "A0018",
    "name": "Company letterhead pads",
    "nameAr": "دفتر ورق مؤسسة",
    "category": "stationery",
    "catalogCategory": "Office stationery",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 16
    },
    "minimum": 6,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1400,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Uncoated writing paper suitable for correspondence.",
    "materialAr": "ورق كتابة غير مطلي مناسب للمراسلات.",
    "description": "Use branded letterhead for business letters. Each sheet carries the company logo and contact details, with space for the message.",
    "descriptionAr": "أوراق مراسلات رسمية مطبوعة بترويسة تحمل شعار المنشأة وبيانات التواصل، مع مساحة لكتابة الخطابات.",
    "specifications": "Print the establishment's letterhead and contact details at the approved size.",
    "specificationsAr": "طباعة ترويسة المنشأة وبيانات التواصل بالمقاس المعتمد.",
    "requirements": "Commercial registration, mobile number, tax number and address",
    "requirementsAr": "السجل التجاري ورقم الجوال والرقم الضريبي والعنوان",
    "intake": [
      "Commercial registration number",
      "Mobile number",
      "Address",
      "Tax number if applicable",
      "Establishment or company name",
      "Paper type: textured, snowy, shaded or wavy",
      "Pad length",
      "Pad width"
    ],
    "intakeAr": [
      "رقم السجل التجاري",
      "رقم الجوال",
      "العنوان",
      "الرقم الضريبي إن وجد",
      "اسم المنشأة أو الشركة",
      "نوع الورق: محبّب أو ثلجي أو مظلّل أو مموّج",
      "طول الدفتر",
      "عرض الدفتر"
    ],
    "image": "./media/product-19-v2.webp",
    "options": []
  },
  {
    "id": "paper-coupon-books",
    "row": 20,
    "code": "A0019",
    "name": "Paper coupon books",
    "nameAr": "دفتر كوبون ورقي",
    "category": "stationery",
    "catalogCategory": "Coupons",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 8
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 600,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Writable printing paper.",
    "materialAr": "ورق طباعة قابل للكتابة.",
    "description": "Books of paper coupons for offers or collection, printed with the issuing organisation's details.",
    "descriptionAr": "دفاتر قسائم ورقية للعروض أو التحصيل، مطبوعة ببيانات الجهة المصدرة.",
    "specifications": "Print, cut and assemble the coupons into books according to the selected model.",
    "specificationsAr": "طباعة القسائم وقصّها وتجميعها في دفاتر وفق النموذج المختار.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Original only, original plus one copy, or original plus two copies",
      "Starting serial number: 1 or another number",
      "Book length",
      "Book width"
    ],
    "intakeAr": [
      "الأصل فقط أو الأصل مع نسخة أو الأصل مع نسختين",
      "بداية الترقيم التسلسلي: 1 أو رقم آخر",
      "طول الدفتر",
      "عرض الدفتر"
    ],
    "image": "./media/product-20-v3.webp",
    "options": []
  },
  {
    "id": "premium-coupon-books",
    "row": 21,
    "code": "A0020",
    "name": "Premium coupon books",
    "nameAr": "دفتر كوبون فاخر",
    "category": "stationery",
    "catalogCategory": "Coupons",
    "type": "Book or pad",
    "available": true,
    "measurePricing": {
      "kind": "pad",
      "rate": 25
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 600,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Cardstock or premium paper according to the sample.",
    "materialAr": "ورق مقوّى أو ورق فاخر بحسب العيّنة.",
    "description": "Gift or promotional coupons printed on premium paper with the organisation's branding.",
    "descriptionAr": "قسائم هدايا أو عروض ترويجية مطبوعة على ورق فاخر بهوية الجهة.",
    "specifications": "Print and cut the coupons to the approved size and finish them according to the sample.",
    "specificationsAr": "طباعة القسائم وقصّها بالمقاس المعتمد وتشطيبها وفق العيّنة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Starting serial number: 1 or another number",
      "Book length",
      "Book width",
      "Thick or thin premium paper"
    ],
    "intakeAr": [
      "بداية الترقيم التسلسلي: 1 أو رقم آخر",
      "طول الدفتر",
      "عرض الدفتر",
      "ورق فاخر سميك أو رقيق"
    ],
    "image": "./media/product-20.webp",
    "options": []
  },
  {
    "id": "paper-stickers",
    "row": 22,
    "code": "A0021",
    "name": "Paper stickers",
    "nameAr": "ملصق (ستكر ورقي)",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 30
    },
    "minimum": 500,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1500,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Self-adhesive paper with a backing liner.",
    "materialAr": "ورق لاصق ذاتيًا مع بطانة خلفية.",
    "description": "Self-adhesive paper labels identify products or decorate paper packaging. Each printed sticker peels away from its backing.",
    "descriptionAr": "ملصقات ورقية ذاتية اللصق للتعريف بالمنتجات أو تزيين العبوات الورقية. يُنزع كل ملصق مطبوع عن ورقة الحماية قبل تثبيته.",
    "specifications": "Print the design and cut the sticker outline while retaining the removable backing liner.",
    "specificationsAr": "طباعة التصميم وقصّ محيط الملصق مع إبقاء البطانة الخلفية القابلة للإزالة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "Custom contour cutting or straight cutting"
    ],
    "intakeAr": [
      "طول الملصق",
      "عرض الملصق",
      "الكمية",
      "قصّ حسب الشكل المخصّص أو قصّ مستقيم"
    ],
    "image": "./media/product-22.webp",
    "options": [
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "small-nylon-stickers",
    "row": 23,
    "code": "A0022",
    "name": "Small nylon stickers",
    "nameAr": "ستكر نايلون (ملصقات صغيرة)",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 50
    },
    "minimum": 500,
    "maximum": 100000,
    "maximumStandardAreaCm2": 600,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Self-adhesive plastic film.",
    "materialAr": "غشاء بلاستيكي لاصق ذاتيًا.",
    "description": "Small self-adhesive nylon labels for products and packaging, printed with your design and cut to the approved shape.",
    "descriptionAr": "ستيكرات نايلون صغيرة لتسمية المنتجات أو تمييز العبوات، تُطبع بتصميمك وتُقصّ بالشكل المعتمد.",
    "specifications": "Print the design and cut the shape at the approved size on a removable backing liner.",
    "specificationsAr": "طباعة التصميم وقصّ الشكل بالمقاس المعتمد على بطانة خلفية قابلة للإزالة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "Custom contour cutting or straight cutting"
    ],
    "intakeAr": [
      "طول الملصق",
      "عرض الملصق",
      "الكمية",
      "قصّ حسب الشكل المخصّص أو قصّ مستقيم"
    ],
    "image": "./media/product-23.webp",
    "options": [
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "large-a4-nylon-stickers",
    "row": 24,
    "code": "A0022",
    "name": "Nylon stickers",
    "nameAr": "ستكر نايلون",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 50
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1000000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": 1,
    "smallOrderValue": "1.5x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Self-adhesive plastic film.",
    "materialAr": "غشاء بلاستيكي لاصق ذاتيًا.",
    "description": "Nylon stickers for product labels and packaging, printed and cut to the approved size.",
    "descriptionAr": "ملصقات نايلون للعبوات والمنتجات، تُطبع وتُقص بالمقاس المعتمد.",
    "specifications": "Print the design and cut the shape at the approved size on a removable backing liner.",
    "specificationsAr": "طباعة التصميم وقصّ الشكل بالمقاس المعتمد على بطانة خلفية قابلة للإزالة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "Custom contour cutting or straight cutting"
    ],
    "intakeAr": [
      "طول الملصق",
      "عرض الملصق",
      "الكمية",
      "قصّ حسب الشكل المخصّص أو قصّ مستقيم"
    ],
    "image": "./media/product-24.webp",
    "options": [
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "large-a4-german-vinyl-stickers",
    "row": 25,
    "code": "A0023",
    "name": "German vinyl stickers",
    "nameAr": "ستكر ألماني",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 70
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 1000000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": 1,
    "smallOrderValue": "1.5x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Self-adhesive vinyl from the approved German grade.",
    "materialAr": "فينيل لاصق ذاتيًا من الخامة الألمانية المعتمدة.",
    "description": "A vinyl sticker for graphics and branding on smooth surfaces.",
    "descriptionAr": "ملصق فينيل لعرض الرسومات والهوية البصرية على الأسطح الملساء.",
    "specifications": "Produce the design and cut the vinyl to the approved size and shape.",
    "specificationsAr": "تنفيذ التصميم وقصّ الفينيل بالمقاس والشكل المعتمدين.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "Custom contour cutting or straight cutting"
    ],
    "intakeAr": [
      "طول الملصق",
      "عرض الملصق",
      "الكمية",
      "قصّ حسب الشكل المخصّص أو قصّ مستقيم"
    ],
    "image": "./media/product-25.webp",
    "options": [
      {
        "id": "custom-contour-cutting",
        "label": "Custom contour cutting",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "chinese-banner-printing",
    "row": 26,
    "code": "A0024",
    "name": "Chinese banner printing",
    "nameAr": "بنر صيني",
    "category": "signage",
    "catalogCategory": "Advertising banners",
    "type": "Banner",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 50
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 500000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": 1,
    "smallOrderValue": "1.2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Chinese fabric-reinforced PVC banner material.",
    "materialAr": "خامة بنر صينية من كلوريد البولي فينيل المقوّى بالنسيج.",
    "description": "A flexible banner printed with an advertisement or event design.",
    "descriptionAr": "بنر مرن تُطبع عليه مادة إعلانية أو تصميم خاص بفعالية.",
    "specifications": "Colour printing and cutting to the approved size.",
    "specificationsAr": "طباعة بالألوان وقص بالمقاس المعتمد.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-26-v2.webp",
    "options": []
  },
  {
    "id": "korean-banner-printing",
    "row": 27,
    "code": "A0025",
    "name": "Korean banner printing",
    "nameAr": "بنر كوري",
    "category": "signage",
    "catalogCategory": "Advertising banners",
    "type": "Banner",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 70
    },
    "minimum": 10,
    "maximum": 100000,
    "maximumStandardAreaCm2": 500000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": 1,
    "smallOrderValue": "1.2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Korean fabric-reinforced PVC banner material.",
    "materialAr": "خامة بنر كورية من كلوريد البولي فينيل المقوّى بالنسيج.",
    "description": "A flexible printed banner displaying an advertisement or event identity.",
    "descriptionAr": "بنر مرن مطبوع لعرض إعلان أو إبراز الهوية البصرية لفعالية.",
    "specifications": "Colour printing and cutting to the approved size.",
    "specificationsAr": "طباعة بالألوان وقص بالمقاس المعتمد.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-27-v2.webp",
    "options": []
  },
  {
    "id": "roll-up-display-stands",
    "row": 28,
    "code": "A0026",
    "name": "Roll up display stands",
    "nameAr": "رول أب",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Stand",
    "available": true,
    "piecePrice": 140,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Rollable display material, retractable base and support pole.",
    "materialAr": "خامة عرض قابلة للّف وقاعدة سحب وعمود داعم.",
    "description": "A portable pull-up banner for exhibitions and events. Pull the printed graphic up from its base for display, then roll it back in for transport.",
    "descriptionAr": "ستاند إعلاني متنقل للمعارض والفعاليات. تُسحب واجهة الرول أب المطبوعة من القاعدة للعرض ثم تُلفّ داخلها عند النقل.",
    "specifications": "Print the display face at the size suited to the base and fit it into the retractable mechanism.",
    "specificationsAr": "طباعة واجهة العرض بمقاس يناسب القاعدة وتركيبها في آلية السحب واللف.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Size: small 50 x 150 cm, medium 85 x 200 cm, or large 100 x 200 cm"
    ],
    "intakeAr": [
      "المقاس: صغير 50 × 150 سم، أو متوسط 85 × 200 سم، أو كبير 100 × 200 سم"
    ],
    "image": "./media/product-28-v2.webp",
    "options": [
      {
        "id": "medium-size",
        "label": "Medium size",
        "labelAr": "مقاس متوسط",
        "multiplier": 1.3,
        "group": "size",
        "dimensions": "85 × 200 cm",
        "dimensionsAr": "85 × 200 سم"
      },
      {
        "id": "large-size",
        "label": "Large size",
        "labelAr": "مقاس كبير",
        "multiplier": 1.8,
        "group": "size",
        "dimensions": "100 × 200 cm",
        "dimensionsAr": "100 × 200 سم"
      }
    ]
  },
  {
    "id": "canvas-prints",
    "row": 29,
    "code": "A0027",
    "name": "Canvas prints",
    "nameAr": "كانفس",
    "category": "signage",
    "catalogCategory": "Art prints",
    "type": "Canvas sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 70
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Canvas fabric intended for printing.",
    "materialAr": "قماش كانفس مخصّص للطباعة.",
    "description": "A photograph or artwork printed on a piece of canvas at the requested size.",
    "descriptionAr": "صورة فوتوغرافية أو عمل فني يُطبع على قماش كانفس بالمقاس المطلوب.",
    "specifications": "Colour printing and cutting the fabric, leaving a stretching margin when requested.",
    "specificationsAr": "طباعة بالألوان وقص القماش، مع ترك هامش للشد عند الطلب.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-29.webp",
    "options": []
  },
  {
    "id": "perforated-vinyl-stickers",
    "row": 30,
    "code": "A0028",
    "name": "Perforated vinyl stickers",
    "nameAr": "ستكر مثقب",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 70
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Perforated self-adhesive vinyl.",
    "materialAr": "فينيل مثقّب ذاتي الالتصاق.",
    "description": "Perforated window graphics display your design on the outward-facing side of the glass. Small holes in the vinyl allow a view through it.",
    "descriptionAr": "ستيكر زجاج مثقّب يعرض التصميم على الوجه الخارجي للواجهة الزجاجية، وتسمح فتحات الفينيل الصغيرة بالرؤية من خلاله.",
    "specifications": "Print the outward-facing side and cut to the approved glass dimensions.",
    "specificationsAr": "طباعة الوجه الخارجي وقص الملصق حسب أبعاد الزجاج المعتمدة.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-30-v2.webp",
    "options": []
  },
  {
    "id": "cut-out-vinyl-graphics",
    "row": 31,
    "code": "A0029",
    "name": "Cut out vinyl graphics",
    "nameAr": "ستكر مفرغ",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 100
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Self-adhesive vinyl on a release liner.",
    "materialAr": "فينيل ذاتي الالتصاق مثبت على بطانة قابلة للنزع.",
    "description": "Die-cut vinyl lettering and logos transfer directly to the display surface, leaving the space around each shape clear.",
    "descriptionAr": "حروف وشعارات فينيل مفرّغة تُنقل إلى سطح العرض، فيبقى ما حول الحروف والأشكال ظاهرًا من دون خلفية للملصق.",
    "specifications": "Cut along the design path, weed the excess vinyl and prepare the elements for transfer.",
    "specificationsAr": "القص على مسار التصميم وإزالة الفينيل الزائد وتجهيز العناصر للنقل.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-31.webp",
    "options": []
  },
  {
    "id": "foam-wall-panels",
    "row": 32,
    "code": "A0030",
    "name": "Foam wall panels",
    "nameAr": "لوحة فلين جدارية",
    "category": "signage",
    "catalogCategory": "Wall panels",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 110
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 14000,
    "minimumOrderAreaCm2": 3500,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Lightweight foam board.",
    "materialAr": "لوح فلين خفيف الوزن.",
    "description": "A lightweight foam board sign for indoor walls. A printed sticker on the face carries graphics or directions, with the edges trimmed to size.",
    "descriptionAr": "لوحة فوم بورد خفيفة للجدران الداخلية، يُثبّت على وجهها ملصق مطبوع بالرسومات أو الإرشادات وتُقصّ حوافها حسب المقاس.",
    "specifications": "Apply the design to the panel face and trim the edges to the approved size.",
    "specificationsAr": "تطبيق التصميم على واجهة اللوح وتشذيب الحواف حسب المقاس المعتمد.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-32-v2.webp",
    "options": []
  },
  {
    "id": "forex-wall-panels",
    "row": 33,
    "code": "A0031",
    "name": "Forex wall panels",
    "nameAr": "لوحة فوركس جدارية",
    "category": "signage",
    "catalogCategory": "Wall panels",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 140
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 28000,
    "minimumOrderAreaCm2": 3500,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Foamed PVC board (Forex).",
    "materialAr": "لوح من كلوريد البولي فينيل الرغوي (فوركس).",
    "description": "A rigid Forex sign made from foamed PVC board. A printed sticker on the face carries a logo or directions for visitors.",
    "descriptionAr": "لوحة فوركس جدارية من البلاستيك الرغوي الصلب، يُثبّت على وجهها ملصق مطبوع بشعار المنشأة أو بإرشادات للزوار.",
    "specifications": "Apply the design to the board surface and cut it to the approved size and shape.",
    "specificationsAr": "تطبيق التصميم على سطح اللوح وقصه وفق المقاس والشكل المعتمدين.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-33-v3.webp",
    "options": []
  },
  {
    "id": "stretched-canvas-wall-art",
    "row": 34,
    "code": "A0032",
    "name": "Stretched canvas wall art",
    "nameAr": "لوحة كانفس جدارية",
    "category": "signage",
    "catalogCategory": "Wall panels",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 180
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 7000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Canvas fabric and a wooden stretcher frame.",
    "materialAr": "قماش كانفس وإطار خشبي للشد.",
    "description": "Wall art made from printed canvas stretched over an internal frame.",
    "descriptionAr": "لوحة جدارية من قماش كانفس مطبوع ومشدود على إطار داخلي.",
    "specifications": "Print the image, stretch the fabric and secure its edges to the frame.",
    "specificationsAr": "طباعة الصورة وشد القماش وتثبيت حوافه على الإطار.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-34.webp",
    "options": []
  },
  {
    "id": "acrylic-wall-panels",
    "row": 35,
    "code": "A0033",
    "name": "Acrylic wall panels",
    "nameAr": "لوحة كريليك جدارية",
    "category": "signage",
    "catalogCategory": "Wall panels",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 400
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 3500,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Acrylic sheet.",
    "materialAr": "لوح أكريليك.",
    "description": "An acrylic wall panel displaying a logo, name or instructions.",
    "descriptionAr": "لوحة جدارية من الأكريليك لعرض شعار أو اسم أو إرشادات.",
    "specifications": "Cut the sheet and apply the text or logo according to the approved design and size.",
    "specificationsAr": "قص اللوح وتطبيق النص أو الشعار وفق التصميم والمقاس المعتمدين.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "High or low acrylic thickness"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية",
      "سماكة لوح الأكريليك: سميك أم رفيع"
    ],
    "image": "./media/product-35.webp",
    "options": [
      {
        "id": "high-thickness",
        "label": "High thickness",
        "labelAr": "سماكة عالية",
        "multiplier": 1.5
      }
    ]
  },
  {
    "id": "wall-mounted-banner-panels",
    "row": 36,
    "code": "A0034",
    "name": "Wall mounted banner panels",
    "nameAr": "لوحة بنر جدارية",
    "category": "signage",
    "catalogCategory": "Wall panels",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 140
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 45000,
    "minimumOrderAreaCm2": 7000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Flexible banner material and a tensioning structure as requested.",
    "materialAr": "خامة بنر مرنة مع هيكل للشد حسب الطلب.",
    "description": "A printed banner face prepared for wall display.",
    "descriptionAr": "واجهة بنر مطبوعة ومجهّزة للعرض على الجدار.",
    "specifications": "Print the face and finish the edges to suit the agreed mounting method.",
    "specificationsAr": "طباعة الواجهة وإنهاء الحواف بما يناسب طريقة التثبيت المتفق عليها.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-36-v2.webp",
    "options": []
  },
  {
    "id": "foam-floor-display-stands",
    "row": 37,
    "code": "A0035",
    "name": "Foam floor display stands",
    "nameAr": "ستاند أرضي فلين",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Stand",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 140
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 28000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Lightweight foam board and a rear support or base.",
    "materialAr": "لوح فلين خفيف الوزن ودعامة خلفية أو قاعدة.",
    "description": "A freestanding foam board display for event advertising or a flat character cut-out, with a support or base suited to the panel’s shape.",
    "descriptionAr": "ستاند عرض أرضي من الفوم بورد للإعلانات أو لمجسّم شخصية مسطّح في الفعاليات، مع دعامة أو قاعدة تناسب شكل اللوحة.",
    "specifications": "Apply the design, cut the board outline and prepare a support suitable for the shape.",
    "specificationsAr": "تطبيق التصميم وقص محيط اللوح وتجهيز دعامة تناسب شكله.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-37-v2.webp",
    "options": []
  },
  {
    "id": "forex-floor-display-stands",
    "row": 38,
    "code": "A0036",
    "name": "Forex floor display stands",
    "nameAr": "ستاند أرضي فوركس",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Stand",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 160
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 28000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Foamed PVC board (Forex) and a base or support.",
    "materialAr": "لوح من كلوريد البولي فينيل الرغوي (فوركس) وقاعدة أو دعامة.",
    "description": "A floor stand with a Forex face for advertisements or instructions.",
    "descriptionAr": "حامل أرضي بواجهة من الفوركس لعرض الإعلانات أو الإرشادات.",
    "specifications": "Produce and cut the display face and prepare the base or support to suit the size.",
    "specificationsAr": "تنفيذ واجهة العرض وقصّها وتجهيز قاعدة أو دعامة تناسب المقاس.",
    "requirements": "Design content",
    "requirementsAr": "محتوى التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "High or low Forex thickness"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية",
      "سماكة لوح الفوركس: سميك أم رفيع"
    ],
    "image": "./media/product-38-v2.webp",
    "options": [
      {
        "id": "high-thickness",
        "label": "High thickness",
        "labelAr": "سماكة عالية",
        "multiplier": 1.5
      }
    ]
  },
  {
    "id": "acrylic-floor-stand",
    "row": 39,
    "code": "A0037",
    "name": "Acrylic floor stand",
    "nameAr": "ستاند أرضي أكريليك",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Stand",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 500
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 28000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 36 to 70 hours",
    "turnaroundAr": "حوالي 36 إلى 70 ساعة",
    "material": "Acrylic sheets and a support base.",
    "materialAr": "ألواح أكريليك وقاعدة داعمة.",
    "description": "An acrylic floor stand displaying a logo or an informational message.",
    "descriptionAr": "حامل أرضي من الأكريليك لعرض شعار أو رسالة تعريفية.",
    "specifications": "Cut the stand components, apply the design, and assemble the parts with the base.",
    "specificationsAr": "قص أجزاء الحامل وتطبيق التصميم ثم تجميع الأجزاء مع القاعدة.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "High or low acrylic thickness"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية",
      "سماكة لوح الأكريليك: سميك أم رفيع"
    ],
    "image": "./media/product-39-v2.webp",
    "options": [
      {
        "id": "high-thickness",
        "label": "High thickness",
        "labelAr": "سماكة عالية",
        "multiplier": 1.5
      }
    ]
  },
  {
    "id": "wooden-floor-stand",
    "row": 40,
    "code": "A0038",
    "name": "Wooden floor stand",
    "nameAr": "ستاند أرضي خشبي",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Stand",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 500
    },
    "minimum": 1,
    "maximum": 100000,
    "maximumStandardAreaCm2": 28000,
    "minimumOrderAreaCm2": 10000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 36 to 70 hours",
    "turnaroundAr": "حوالي 36 إلى 70 ساعة",
    "material": "Wood or MDF panels according to the design.",
    "materialAr": "ألواح خشبية أو ألواح ألياف خشبية متوسطة الكثافة بحسب التصميم.",
    "description": "A freestanding wooden sign for event entrances and reception areas, with a printed face to display an advertisement or direct visitors.",
    "descriptionAr": "لوحة عرض خشبية قائمة على الأرض، تصلح عند مداخل الفعاليات أو في الاستقبال لعرض إعلان أو توجيه الزوار.",
    "specifications": "Cut the frame and base, produce the display face, and assemble the stand components.",
    "specificationsAr": "قص الإطار والقاعدة وتنفيذ واجهة العرض وتجميع أجزاء الحامل.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "High or low wood thickness"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية",
      "سماكة اللوح الخشبي: سميك أم رفيع"
    ],
    "image": "./media/product-40-v3.webp",
    "options": [
      {
        "id": "high-thickness",
        "label": "High thickness",
        "labelAr": "سماكة عالية",
        "multiplier": 1.5
      }
    ]
  },
  {
    "id": "acrylic-desk-nameplate",
    "row": 41,
    "code": "A0039",
    "name": "Acrylic desk nameplate",
    "nameAr": "لوحة إسمية مكتبية كريليك",
    "category": "stationery",
    "catalogCategory": "Desk nameplates",
    "type": "Panel",
    "available": true,
    "measurePricing": {
      "kind": "acrylic",
      "rate": 200000
    },
    "minimum": 1,
    "maximum": 100000,
    "minimumOrderVolumeCm3": 1000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Acrylic.",
    "materialAr": "أكريليك.",
    "description": "A freestanding acrylic desk sign displays a name and job title at a reception counter or workstation.",
    "descriptionAr": "لوحة اسم مكتبية من الأكريليك تقف على المكتب أو منضدة الاستقبال لعرض اسم الموظف ومسمّاه الوظيفي.",
    "specifications": "Produce the approved name and title and prepare the nameplate to stand on a desk.",
    "specificationsAr": "تنفيذ الاسم والمسمّى الوظيفي المعتمدين وتجهيز اللوحة لتقف على المكتب.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Item height",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "ارتفاع القطعة",
      "الكمية"
    ],
    "image": "./media/product-41.webp",
    "options": []
  },
  {
    "id": "self-inking-stamp",
    "row": 42,
    "code": "A0040",
    "name": "Self inking stamp",
    "nameAr": "ختم أوتامتيك",
    "category": "stationery",
    "catalogCategory": "Stamps",
    "type": "Stamp",
    "available": true,
    "piecePrice": 100,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Rubber die, self-inking body, and internal ink pad.",
    "materialAr": "قالب ختم مطاطي وجسم ذاتي التحبير ووسادة حبر داخلية.",
    "description": "A self-inking office stamp has an ink pad inside the body, ready for repeated impressions of your organisation’s details.",
    "descriptionAr": "ختم مكتبي أوتوماتيكي بوسادة حبر داخلية، لطباعة بيانات المنشأة على مستندات متتابعة.",
    "specifications": "Produce the approved impression die, fit it into the body, and adjust its alignment.",
    "specificationsAr": "تصنيع قالب البصمة المعتمدة وتركيبه في جسم الختم وضبط محاذاته.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Business name",
      "Business unified number"
    ],
    "intakeAr": [
      "اسم المنشأة",
      "الرقم الموحّد للمنشأة"
    ],
    "image": "./media/product-42-v2.webp",
    "options": []
  },
  {
    "id": "paper-table-stand",
    "row": 43,
    "code": "A0041",
    "name": "Paper table stand",
    "nameAr": "ستاند طاولة ورقي",
    "category": "signage",
    "catalogCategory": "Display stands",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 75
    },
    "minimum": 100,
    "maximum": 100000,
    "lowerThreshold": 20,
    "smallOrderValue": "3x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Foldable cardstock.",
    "materialAr": "ورق مقوّى قابل للطي.",
    "description": "A folded cardstock table tent stands upright to display a guest’s name, a table number or a small advertisement.",
    "descriptionAr": "بطاقة طاولة مطوية من الورق المقوّى تُعرض قائمةً لبيان اسم ضيف أو رقم الطاولة أو إعلان صغير.",
    "specifications": "Print and cut the design and mark the fold lines needed to form the standing base.",
    "specificationsAr": "طباعة التصميم وقصّه وتحديد خطوط الطي اللازمة لتشكيل قاعدة تثبّت البطاقة على الطاولة.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية"
    ],
    "image": "./media/product-43.webp",
    "options": []
  },
  {
    "id": "manual-stamp",
    "row": 44,
    "code": "A0042",
    "name": "Manual stamp",
    "nameAr": "ختم يدوي",
    "category": "stationery",
    "catalogCategory": "Stamps",
    "type": "Stamp",
    "available": true,
    "piecePrice": 60,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Rubber die and manual handle.",
    "materialAr": "قالب ختم مطاطي ومقبض يدوي.",
    "description": "A traditional rubber hand stamp carries your text or logo. Press it onto a separate ink pad before stamping the document.",
    "descriptionAr": "ختم مطاطي يدوي يحمل النص أو الشعار المعتمد. يُضغط على وسادة حبر منفصلة قبل ختم المستند.",
    "specifications": "Engrave the impression from the approved text or logo and attach it to the handle.",
    "specificationsAr": "حفر قالب البصمة وفق النص أو الشعار المعتمد وتثبيته على المقبض.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Business name and unified number, or the stamp details"
    ],
    "intakeAr": [
      "اسم المنشأة ورقمها الموحّد، أو بيانات الختم"
    ],
    "image": "./media/product-44-v2.webp",
    "options": []
  },
  {
    "id": "personal-stamp",
    "row": 45,
    "code": "A0043",
    "name": "Personal stamp",
    "nameAr": "ختم شخصي",
    "category": "stationery",
    "catalogCategory": "Stamps",
    "type": "Stamp",
    "available": true,
    "piecePrice": 60,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Rubber die and a stamp body according to the selected model.",
    "materialAr": "قالب ختم مطاطي وجسم ختم بحسب الطراز المختار.",
    "description": "A personalised name stamp puts your name on documents. The impression can also include your job title.",
    "descriptionAr": "ختم اسم شخصي لطبع اسمك على المستندات، مع إمكانية إضافة المسمّى الوظيفي إلى نص الختم.",
    "specifications": "Arrange the personal text within the approved impression size, then produce and fit the die.",
    "specificationsAr": "ترتيب البيانات الشخصية ضمن مقاس البصمة المعتمد ثم تصنيع قالب الختم وتركيبه.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Stamp details"
    ],
    "intakeAr": [
      "بيانات الختم"
    ],
    "image": "./media/product-45-v3.webp",
    "options": []
  },
  {
    "id": "paper-cups",
    "row": 46,
    "code": "A0044",
    "name": "Paper cups",
    "nameAr": "أكواب ورقية",
    "category": "packaging",
    "catalogCategory": "Paper packaging",
    "type": "Cup",
    "available": true,
    "piecePrice": 0.6,
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "3 to 5 days",
    "turnaroundAr": "3 إلى 5 أيام",
    "material": "Cup paper with an internal lining.",
    "materialAr": "ورق مخصّص للأكواب مع بطانة داخلية.",
    "description": "Custom paper cups show a café logo or event design on the outside of each cup.",
    "descriptionAr": "أكواب ورقية مطبوعة بشعار المقهى أو بتصميم خاص بالفعالية على الوجه الخارجي للكوب.",
    "specifications": "Apply the design within the printable area appropriate to the approved cup capacity.",
    "specificationsAr": "تطبيق التصميم في مساحة الطباعة التي تناسب سعة الكوب المعتمدة.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Cup size: medium 7, large 9, or extra-large 12"
    ],
    "intakeAr": [
      "مقاس الكوب: متوسط 7، أو كبير 9، أو كبير جدًا 12"
    ],
    "image": "./media/product-46.webp",
    "options": [
      {
        "id": "cup-size-7",
        "label": "Cup size 7",
        "labelAr": "مقاس كوب 7",
        "multiplier": 1,
        "group": "size"
      },
      {
        "id": "cup-size-9",
        "label": "Cup size 9",
        "labelAr": "مقاس كوب 9",
        "multiplier": 1.2,
        "group": "size"
      },
      {
        "id": "cup-size-12",
        "label": "Cup size 12",
        "labelAr": "مقاس كوب 12",
        "multiplier": 1.4,
        "group": "size"
      }
    ]
  },
  {
    "id": "paper-cup-stickers",
    "row": 47,
    "code": "A0045",
    "name": "Paper cup stickers",
    "nameAr": "ستكر أكواب ورقية",
    "category": "stickers",
    "catalogCategory": "Stickers",
    "type": "Sticker",
    "available": true,
    "piecePrice": 0.4,
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Self-adhesive paper or film according to the intended use.",
    "materialAr": "ورق أو غشاء ذاتي الالتصاق بحسب الاستخدام المقصود.",
    "description": "Cup labels carry a logo or order details. The printed stickers are supplied separately for application to the outside of the cup.",
    "descriptionAr": "ملصقات للأكواب تحمل شعار المقهى أو تفاصيل الطلب. تُجهّز الستيكرات منفصلة لتثبيتها على الوجه الخارجي للكوب.",
    "specifications": "Print the design and cut the stickers to the size and shape suitable for the cup.",
    "specificationsAr": "طباعة التصميم وقص الملصقات بالمقاس والشكل المناسبين للكوب.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Cup size: medium 7, large 9, or extra-large 12"
    ],
    "intakeAr": [
      "مقاس الكوب: متوسط 7، أو كبير 9، أو كبير جدًا 12"
    ],
    "image": "./media/product-47-v3.webp",
    "options": [
      {
        "id": "cup-size-7",
        "label": "Cup size 7",
        "labelAr": "مقاس كوب 7",
        "multiplier": 1,
        "group": "size"
      },
      {
        "id": "cup-size-9",
        "label": "Cup size 9",
        "labelAr": "مقاس كوب 9",
        "multiplier": 1.2,
        "group": "size"
      },
      {
        "id": "cup-size-12",
        "label": "Cup size 12",
        "labelAr": "مقاس كوب 12",
        "multiplier": 1.4,
        "group": "size"
      }
    ]
  },
  {
    "id": "paper-presentation-folder",
    "row": 48,
    "code": "A0046",
    "name": "Paper presentation folder",
    "nameAr": "ملف ورقي",
    "category": "stationery",
    "catalogCategory": "Office stationery",
    "type": "Sheet",
    "available": true,
    "piecePrice": 2,
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Cardstock.",
    "materialAr": "ورق مقوّى.",
    "description": "A branded presentation folder holds papers together when handing over a proposal or other business documents.",
    "descriptionAr": "حافظة أوراق مطبوعة بهوية المنشأة لجمع المستندات وتقديمها للعميل، مثل أوراق عرض تجاري.",
    "specifications": "Print and cut the folder, mark its fold lines, and form the pockets according to the approved model.",
    "specificationsAr": "طباعة الملف وقصّه وتحديد خطوط الطي وتشكيل الجيوب وفق النموذج المعتمد.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Folder details",
      "Gloss or matte lamination"
    ],
    "intakeAr": [
      "تفاصيل الملف",
      "تغليف بالسلوفان اللامع أو المطفي"
    ],
    "image": "./media/product-48.webp",
    "options": []
  },
  {
    "id": "school-binder",
    "row": 49,
    "code": "A0047",
    "name": "School binder",
    "nameAr": "مجلد مدرسي",
    "category": "stationery",
    "catalogCategory": "Office stationery",
    "type": "Binder",
    "available": true,
    "piecePrice": 60,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Polypropylene (PP) or cardstock.",
    "materialAr": "بولي بروبيلين أو ورق مقوّى.",
    "description": "A school binder printed with the school name or logo for holding student papers.",
    "descriptionAr": "مجلّد مدرسي مطبوع عليه اسم المدرسة أو شعارها لحفظ أوراق الطلاب.",
    "specifications": "Print the cover in the approved size and design.",
    "specificationsAr": "طباعة الغلاف بالمقاس والتصميم المعتمدين.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Folder details",
      "Selected design"
    ],
    "intakeAr": [
      "تفاصيل الملف",
      "التصميم المختار"
    ],
    "image": "./media/product-49-v2.webp",
    "options": []
  },
  {
    "id": "ceramic-mugs",
    "row": 50,
    "code": "A0048",
    "name": "Ceramic mugs",
    "nameAr": "اكواب سيراميك",
    "category": "gifts",
    "catalogCategory": "Promotional gifts",
    "type": "Cup",
    "available": true,
    "piecePrice": 15,
    "minimum": 20,
    "maximum": 100000,
    "lowerThreshold": 1,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "A ceramic mug prepared for printing.",
    "materialAr": "كوب سيراميك مهيّأ للطباعة.",
    "description": "A personalised ceramic mug can carry a name, company logo or photograph and is supplied ready to use.",
    "descriptionAr": "كوب سيراميك مطبوع باسم أو شعار شركة أو صورة شخصية، ويُسلّم جاهزًا للاستخدام.",
    "specifications": "Print the design within the designated area on the mug.",
    "specificationsAr": "يُطبع التصميم ضمن المساحة المخصصة للطباعة على الكوب.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Mug details"
    ],
    "intakeAr": [
      "مواصفات الكوب"
    ],
    "image": "./media/product-50.webp",
    "options": []
  },
  {
    "id": "black-and-white-document-printing",
    "row": 51,
    "code": "A0049",
    "name": "Black and white document printing",
    "nameAr": "طباعة أوراق (أسود)",
    "category": "services",
    "catalogCategory": "Document printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 2
    },
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "White printing paper.",
    "materialAr": "ورق طباعة أبيض.",
    "description": "Paper copies printed in black and grayscale and arranged in page order.",
    "descriptionAr": "نسخ ورقية مطبوعة بالأسود وتدرجات الرمادي، مرتبة بحسب تسلسل الصفحات.",
    "specifications": "Print the required pages and copies in the agreed size and with the agreed number of printed sides.",
    "specificationsAr": "تُطبع الصفحات والنسخ المطلوبة بالمقاس المتفق عليه، على وجه واحد أو وجهين بحسب الاتفاق.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "A4, A5, or A3 size",
      "Single-sided or double-sided printing",
      "Page count"
    ],
    "intakeAr": [
      "المقاس: A4 أو A5 أو A3",
      "الطباعة على وجه واحد أو وجهين",
      "عدد الصفحات"
    ],
    "image": "./media/product-51-v2.webp",
    "options": []
  },
  {
    "id": "colour-document-printing",
    "row": 52,
    "code": "A0050",
    "name": "Colour document printing",
    "nameAr": "طباعة أوراق (ملون)",
    "category": "services",
    "catalogCategory": "Document printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 10
    },
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "White paper for colour printing.",
    "materialAr": "ورق أبيض مخصص للطباعة الملونة.",
    "description": "Colour paper copies of a document, including its text and images as shown in the approved file.",
    "descriptionAr": "نسخ ورقية ملونة من المستند، تشمل النصوص والصور كما تظهر في الملف المعتمد.",
    "specifications": "Print the required pages and copies in the agreed size and with the agreed number of printed sides.",
    "specificationsAr": "تُطبع الصفحات والنسخ المطلوبة بالمقاس المتفق عليه، على وجه واحد أو وجهين بحسب الاتفاق.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "A4, A5, or A3 size",
      "Single-sided or double-sided printing",
      "Page count"
    ],
    "intakeAr": [
      "المقاس: A4 أو A5 أو A3",
      "الطباعة على وجه واحد أو وجهين",
      "عدد الصفحات"
    ],
    "image": "./media/product-52-v2.webp",
    "options": []
  },
  {
    "id": "colour-printing-on-black-paper",
    "row": 53,
    "code": "A0051",
    "name": "Colour printing on black paper",
    "nameAr": "طباعة ورق أسود (ملون)",
    "category": "print",
    "catalogCategory": "Specialty printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 15
    },
    "minimum": 100,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Black paper suitable for printing.",
    "materialAr": "ورق أسود قابل للطباعة.",
    "description": "A colour design printed on black paper, with the appearance of the colours established on a print sample.",
    "descriptionAr": "تصميم ملون مطبوع على ورق أسود، ويُعتمد مظهر الألوان بناءً على عينة مطبوعة.",
    "specifications": "Print the approved colours and use a white underbase when the design requires it.",
    "specificationsAr": "تُطبع الألوان المعتمدة مع استخدام طبقة أساس بيضاء عندما يتطلب التصميم ذلك.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "A4, A5, or A3 size",
      "Single-sided or double-sided printing",
      "Page count"
    ],
    "intakeAr": [
      "المقاس: A4 أو A5 أو A3",
      "الطباعة على وجه واحد أو وجهين",
      "عدد الصفحات"
    ],
    "image": "./media/product-53.webp",
    "options": []
  },
  {
    "id": "premium-paper-printing",
    "row": 54,
    "code": "A0052",
    "name": "Premium paper printing",
    "nameAr": "طباعة ورق فاخر",
    "category": "print",
    "catalogCategory": "Specialty printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "pages",
      "rate": 13
    },
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Premium paper in the selected weight and texture.",
    "materialAr": "ورق فاخر بالوزن والملمس المختارين.",
    "description": "A design printed on selected paper for invitations, correspondence, and special printed items.",
    "descriptionAr": "تصميم يُطبع على ورق مختار للدعوات والمراسلات والمطبوعات الخاصة.",
    "specifications": "Print and cut the selected paper to the approved size.",
    "specificationsAr": "يُطبع التصميم على الورق المختار، ثم يُقص وفق المقاس المعتمد.",
    "requirements": "PDF file",
    "requirementsAr": "ملف بصيغة بي دي إف",
    "intake": [
      "A4, A5, or A3 size",
      "Single-sided or double-sided printing",
      "Page count"
    ],
    "intakeAr": [
      "المقاس: A4 أو A5 أو A3",
      "الطباعة على وجه واحد أو وجهين",
      "عدد الصفحات"
    ],
    "image": "./media/product-54-v2.webp",
    "options": []
  },
  {
    "id": "garment-printing",
    "row": 55,
    "code": "A0053",
    "name": "Garment printing",
    "nameAr": "طباعة ملابس",
    "category": "gifts",
    "catalogCategory": "Textile printing",
    "type": "Service",
    "available": true,
    "piecePrice": 25,
    "printAreaIntake": true,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "A garment made from a material suitable for printing.",
    "materialAr": "قطعة ملابس بخامة مناسبة للطباعة.",
    "description": "A garment bearing a logo or phrase in the approved position.",
    "descriptionAr": "قطعة ملابس تحمل شعارًا أو عبارة في الموضع المعتمد.",
    "specifications": "Apply the print at the agreed artwork size and position.",
    "specificationsAr": "تُنفذ الطباعة وفق مقاس التصميم وموضعه المتفق عليهما.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details",
      "Front only or front and back",
      "Front print dimensions",
      "Back print dimensions, if applicable"
    ],
    "intakeAr": [
      "تفاصيل الطباعة",
      "الطباعة على الأمام فقط أم على الأمام والخلف",
      "أبعاد الطباعة الأمامية",
      "أبعاد الطباعة الخلفية عند طلبها"
    ],
    "image": "./media/product-55.webp",
    "options": []
  },
  {
    "id": "dtf-garment-printing",
    "row": 56,
    "code": "A0054",
    "name": "DTF garment printing",
    "nameAr": "طباعة ملابس دي تي إف",
    "category": "gifts",
    "catalogCategory": "Textile printing",
    "type": "Service",
    "available": true,
    "piecePrice": 40,
    "printAreaIntake": true,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Fabric suitable for heat transfer and DTF film.",
    "materialAr": "قماش مناسب للنقل الحراري وفيلم مخصص للطباعة المباشرة.",
    "description": "Direct-to-film (DTF) garment printing transfers a colour design from film onto the fabric with a heat press.",
    "descriptionAr": "طباعة حرارية للملابس بتقنية دي تي إف، يُنقل فيها التصميم الملون من فيلم الطباعة إلى القماش بالمكبس الحراري.",
    "specifications": "Print the design onto film and heat-press it at the approved position.",
    "specificationsAr": "يُطبع التصميم على الفيلم، ثم يُنقل بالمكبس الحراري إلى الموضع المعتمد.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details",
      "Front only or front and back",
      "Front print dimensions",
      "Back print dimensions, if applicable"
    ],
    "intakeAr": [
      "تفاصيل الطباعة",
      "الطباعة على الأمام فقط أم على الأمام والخلف",
      "أبعاد الطباعة الأمامية",
      "أبعاد الطباعة الخلفية عند طلبها"
    ],
    "image": "./media/product-56.webp",
    "options": []
  },
  {
    "id": "cap-printing",
    "row": 57,
    "code": "A0055",
    "name": "Cap printing",
    "nameAr": "طباعة طاقية",
    "category": "gifts",
    "catalogCategory": "Textile printing",
    "type": "Service",
    "available": true,
    "piecePrice": 15,
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": 5,
    "smallOrderValue": "1.5x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "A fabric cap suitable for printing.",
    "materialAr": "طاقية قماشية مناسبة للطباعة.",
    "description": "A cap printed with a logo or name within the available print area.",
    "descriptionAr": "طاقية يُطبع عليها شعار أو اسم ضمن مساحة الطباعة المتاحة.",
    "specifications": "Size the artwork and print it at the approved position.",
    "specificationsAr": "يُضبط مقاس التصميم ويُطبع في الموضع المعتمد.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details"
    ],
    "intakeAr": [
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-57.webp",
    "options": []
  },
  {
    "id": "metal-keychain",
    "row": 58,
    "code": "A0056",
    "name": "Metal keychain",
    "nameAr": "ميدالية معدينة",
    "category": "gifts",
    "catalogCategory": "Promotional gifts",
    "type": "Keychain",
    "available": true,
    "piecePrice": 35,
    "minimum": 10,
    "maximum": 100000,
    "lowerThreshold": 1,
    "smallOrderValue": "1.5x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Metal piece and key ring.",
    "materialAr": "قطعة معدنية وحلقة مفاتيح.",
    "description": "A personalised metal keyring carries a name or logo alongside a set of keys.",
    "descriptionAr": "علاّقة مفاتيح معدنية تُخصّص باسم شخص أو شعار منشأة لتقديمها هدية.",
    "specifications": "Customize the available area on the keychain according to the selected model.",
    "specificationsAr": "تُخصص المساحة المتاحة على الميدالية وفق النموذج المختار.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details"
    ],
    "intakeAr": [
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-58.webp",
    "options": []
  },
  {
    "id": "sash-printing",
    "row": 59,
    "code": "A0057",
    "name": "Sash printing",
    "nameAr": "طباعة وشاح",
    "category": "gifts",
    "catalogCategory": "Textile printing",
    "type": "Service",
    "available": true,
    "piecePrice": 30,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Sash fabric suitable for printing.",
    "materialAr": "قماش وشاح مناسب للطباعة.",
    "description": "A printed sash bearing a name, phrase, or event logo.",
    "descriptionAr": "وشاح مطبوع يحمل اسمًا أو عبارة أو شعار المناسبة.",
    "specifications": "Apply the print according to the phrase length and its approved arrangement on the sash.",
    "specificationsAr": "تُنفذ الطباعة بما يناسب طول العبارة وتوزيعها المعتمد على الوشاح.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details"
    ],
    "intakeAr": [
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-59-v2.webp",
    "options": []
  },
  {
    "id": "dtf-sash-printing",
    "row": 60,
    "code": "A0058",
    "name": "DTF sash printing",
    "nameAr": "طباعة وشاح دي تي إف",
    "category": "gifts",
    "catalogCategory": "Textile printing",
    "type": "Service",
    "available": true,
    "piecePrice": 40,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Sash fabric suitable for heat transfer and DTF film.",
    "materialAr": "قماش وشاح مناسب للنقل الحراري وفيلم مخصص للطباعة المباشرة.",
    "description": "A sash bearing colour text or artwork applied by DTF heat transfer.",
    "descriptionAr": "وشاح يحمل نصًا ملونًا أو تصميمًا يُنقل حراريًا من فيلم الطباعة المباشرة.",
    "specifications": "Print the artwork onto film and heat-press it at the approved size and position.",
    "specificationsAr": "يُطبع التصميم على الفيلم، ثم يُنقل بالمكبس الحراري وفق المقاس والموضع المعتمدين.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details"
    ],
    "intakeAr": [
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-60.webp",
    "options": []
  },
  {
    "id": "acrylic-award",
    "row": 63,
    "code": "A0061",
    "name": "Acrylic award",
    "nameAr": "درع اكريليك",
    "category": "awards",
    "catalogCategory": "Presentation awards",
    "type": "Award",
    "available": true,
    "piecePrice": 240,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Acrylic (PMMA).",
    "materialAr": "أكريليك (بولي ميثيل ميثاكريلات).",
    "description": "An acrylic recognition plaque displays the recipient’s name and the organisation’s logo, printed or engraved according to the selected model.",
    "descriptionAr": "درع تكريم أكريليك يحمل اسم المكرّم وشعار الجهة، يُنفّذ بالطباعة أو الحفر بحسب النموذج المختار.",
    "specifications": "Produce the text and logo by printing or engraving according to the approved model.",
    "specificationsAr": "يُنفذ النص والشعار بالطباعة أو الحفر بحسب النموذج المعتمد.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Award shape",
      "Printing details"
    ],
    "intakeAr": [
      "شكل الدرع",
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-63.webp",
    "options": []
  },
  {
    "id": "glass-award",
    "row": 64,
    "code": "A0062",
    "name": "Glass award",
    "nameAr": "درع زجاج",
    "category": "awards",
    "catalogCategory": "Presentation awards",
    "type": "Award",
    "available": true,
    "piecePrice": 140,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Glass.",
    "materialAr": "زجاج.",
    "description": "A glass award customized with a recipient name, organization logo, or dedication.",
    "descriptionAr": "درع زجاجي يُخصص باسم المكرّم أو شعار الجهة أو نص الإهداء.",
    "specifications": "Apply the customization by printing or engraving on the selected model.",
    "specificationsAr": "تُضاف التفاصيل بالطباعة أو الحفر على النموذج المختار.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [],
    "intakeAr": [],
    "image": "./media/product-64.webp",
    "options": []
  },
  {
    "id": "custom-acrylic-award",
    "row": 65,
    "code": "A0063",
    "name": "Custom acrylic award",
    "nameAr": "درع اكريليك تفصيل",
    "category": "awards",
    "catalogCategory": "Presentation awards",
    "type": "Award",
    "available": true,
    "measurePricing": {
      "kind": "acrylic",
      "rate": 100000
    },
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 36 to 70 hours",
    "turnaroundAr": "حوالي 36 إلى 70 ساعة",
    "material": "Acrylic (PMMA) in the selected thickness.",
    "materialAr": "أكريليك (بولي ميثيل ميثاكريلات) بالسماكة المختارة.",
    "description": "A bespoke acrylic trophy is cut to the approved outline and finished with the recipient’s text and logo at the selected size.",
    "descriptionAr": "درع أكريليك تفصيل يُقصّ حسب الشكل والمقاس المعتمدين ويُخصّص بالنص والشعار والتشطيب المختار.",
    "specifications": "Cut the award outline according to the drawing and customize the text and logo.",
    "specificationsAr": "يُقص محيط الدرع وفق الرسم، ثم يُضاف النص والشعار حسب الطلب.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [],
    "intakeAr": [],
    "image": "./media/product-65.webp",
    "options": []
  },
  {
    "id": "wooden-award",
    "row": 67,
    "code": "A0065",
    "name": "Wooden award",
    "nameAr": "درع خشبي",
    "category": "awards",
    "catalogCategory": "Presentation awards",
    "type": "Award",
    "available": true,
    "piecePrice": 140,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Wood or medium-density fibreboard (MDF).",
    "materialAr": "خشب أو ألواح ألياف خشبية متوسطة الكثافة.",
    "description": "A wooden presentation award bearing the recipient's name, a logo, or a dedication.",
    "descriptionAr": "درع تكريم خشبي يحمل اسم المكرّم أو شعارًا أو إهداءً.",
    "specifications": "Customize the face by engraving or printing according to the selected finish.",
    "specificationsAr": "تُضاف التفاصيل إلى واجهة الدرع بالحفر أو الطباعة وفق التشطيب المختار.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details",
      "Award shape"
    ],
    "intakeAr": [
      "تفاصيل الطباعة",
      "شكل الدرع"
    ],
    "image": "./media/product-67-v3.webp",
    "options": []
  },
  {
    "id": "crystal-award",
    "row": 69,
    "code": "A0067",
    "name": "Crystal award",
    "nameAr": "درع كريستال",
    "category": "awards",
    "catalogCategory": "Presentation awards",
    "type": "Award",
    "available": true,
    "piecePrice": 140,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 24 to 48 hours",
    "turnaroundAr": "حوالي 24 إلى 48 ساعة",
    "material": "Optical crystal.",
    "materialAr": "كريستال بصري.",
    "description": "A crystal presentation award with customized engraving or printing.",
    "descriptionAr": "درع تكريم من الكريستال يُخصص بالحفر أو الطباعة.",
    "specifications": "Apply the name, logo, or dedication within the available area.",
    "specificationsAr": "يُنفذ الاسم أو الشعار أو الإهداء ضمن المساحة المتاحة.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details",
      "Award shape"
    ],
    "intakeAr": [
      "تفاصيل الطباعة",
      "شكل الدرع"
    ],
    "image": "./media/product-69-v2.webp",
    "options": []
  },
  {
    "id": "graphic-design",
    "row": 71,
    "code": "A0069",
    "name": "Graphic design",
    "nameAr": "تصميم جرافيك",
    "category": "services",
    "catalogCategory": "Design services",
    "type": "Service",
    "available": true,
    "piecePrice": 50,
    "minimum": 1,
    "maximum": 100000,
    "lowerThreshold": "-",
    "smallOrderValue": "-",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Digital design.",
    "materialAr": "تصميم رقمي.",
    "description": "A digital graphic design brings the text and artwork into a single layout, supplied in the agreed format for printing or publication.",
    "descriptionAr": "تصميم جرافيكي يجمع النصوص والعناصر البصرية في تنسيق واحد، ويُسلّم كملف رقمي بالصيغة المتفق عليها للطباعة أو النشر.",
    "specifications": "Arrange text and visual elements at the approved dimensions and export the file in the agreed format.",
    "specificationsAr": "تُرتب النصوص والعناصر البصرية وفق الأبعاد المعتمدة، ثم يُصدّر الملف بالصيغة المتفق عليها.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Printing details"
    ],
    "intakeAr": [
      "تفاصيل الطباعة"
    ],
    "image": "./media/product-71.webp",
    "options": []
  },
  {
    "id": "menu-printing",
    "row": 72,
    "code": "A0070",
    "name": "Menu printing",
    "nameAr": "طباعة منيو",
    "category": "print",
    "catalogCategory": "Restaurant printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 13
    },
    "minimum": 1000,
    "maximum": 100000,
    "lowerThreshold": 100,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 12 to 36 hours",
    "turnaroundAr": "حوالي 12 إلى 36 ساعة",
    "material": "Coated paper or cardstock according to the model.",
    "materialAr": "ورق مطلي أو ورق مقوّى بحسب النموذج.",
    "description": "Printed menus for restaurants and cafés show the dishes, drinks and prices from your approved artwork.",
    "descriptionAr": "قوائم طعام مطبوعة للمطاعم والمقاهي، تعرض أصناف المأكولات والمشروبات والأسعار كما وردت في تصميم المنيو المعتمد.",
    "specifications": "Print and cut the menu in the approved size and with the approved number of printed sides.",
    "specificationsAr": "تُطبع القائمة على وجه واحد أو وجهين بحسب الاعتماد، وتُقص وفق المقاس المعتمد.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Item length",
      "Item width",
      "Quantity",
      "No lamination, gloss lamination, or matte lamination",
      "Single-sided or double-sided printing",
      "Custom-shaped or straight cutting"
    ],
    "intakeAr": [
      "طول القطعة",
      "عرض القطعة",
      "الكمية",
      "بدون تغليف، أو بتغليف لامع، أو بتغليف غير لامع",
      "الطباعة على وجه واحد أو وجهين",
      "القص على شكل مخصص أو القص المستقيم"
    ],
    "image": "./media/product-72.webp",
    "options": [
      {
        "id": "double-sided-printing",
        "label": "Double-sided printing",
        "labelAr": "طباعة على وجهين",
        "multiplier": 2
      },
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "custom-cutting-not-straight",
        "label": "Custom cutting (not straight)",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  },
  {
    "id": "paper-event-favours",
    "row": 73,
    "code": "A0071",
    "name": "Paper event favours",
    "nameAr": "توزيعات ورقية",
    "category": "print",
    "catalogCategory": "Event printing",
    "type": "Sheet",
    "available": true,
    "measurePricing": {
      "kind": "area",
      "rate": 25
    },
    "minimum": 100,
    "maximum": 100000,
    "lowerThreshold": 20,
    "smallOrderValue": "2x",
    "turnaround": "Approximately 10 to 24 hours",
    "turnaroundAr": "حوالي 10 إلى 24 ساعة",
    "material": "Paper or cardstock according to the design.",
    "materialAr": "ورق أو ورق مقوّى بحسب التصميم.",
    "description": "Printed paper party favours carry a name, message or event logo to hand out to guests.",
    "descriptionAr": "توزيعات مناسبات ورقية تُطبع باسم أو عبارة أو شعار الفعالية وتُقدّم للضيوف.",
    "specifications": "Print and cut the pieces to the approved shape and size.",
    "specificationsAr": "تُطبع القطع وتُقص بالشكل والمقاس المعتمدين.",
    "requirements": "Design details",
    "requirementsAr": "تفاصيل التصميم",
    "intake": [
      "Card length",
      "Card width",
      "Card quantity",
      "No lamination, gloss lamination, or matte lamination",
      "Rounded or sharp corners",
      "Single-sided or double-sided printing",
      "Custom-shaped or straight cutting"
    ],
    "intakeAr": [
      "طول البطاقة",
      "عرض البطاقة",
      "عدد البطاقات",
      "بدون تغليف، أو بتغليف لامع، أو بتغليف غير لامع",
      "زوايا مستديرة أو حادة",
      "الطباعة على وجه واحد أو وجهين",
      "القص على شكل مخصص أو القص المستقيم"
    ],
    "image": "./media/product-73-v2.webp",
    "options": [
      {
        "id": "double-sided-printing",
        "label": "Double-sided printing",
        "labelAr": "طباعة على وجهين",
        "multiplier": 2
      },
      {
        "id": "gloss-lamination",
        "label": "Gloss lamination",
        "labelAr": "سلفان لامع",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "matte-lamination",
        "label": "Matte lamination",
        "labelAr": "سلفان مطفي",
        "multiplier": 1.5,
        "group": "lamination"
      },
      {
        "id": "custom-cutting-not-straight",
        "label": "Custom cutting (not straight)",
        "labelAr": "قص حسب الشكل",
        "multiplier": 2
      }
    ]
  }
];
