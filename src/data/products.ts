import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "argan-oil",
    category: "natural-oils",
    name: { en: "Moroccan Argan Oil", fr: "Huile d'Argan du Maroc", ar: "زيت الأركان المغربي" },
    shortDescription: {
      en: "Cold-processed cosmetic argan oil from the argan tree of southwestern Morocco, for hair, skin and nail care formulations.",
      fr: "Huile d'argan cosmétique obtenue à froid, originaire de l'arganeraie du sud-ouest marocain, pour des formulations capillaires, cutanées et des ongles.",
      ar: "زيت أركان تجميلي يُستخرج على البارد من شجر الأركان بجنوب غرب المغرب، يُستخدم في تركيبات العناية بالشعر والبشرة والأظافر.",
    },
    intro: {
      en: "Argan oil is pressed from the kernels of the argan tree (Argania spinosa), a species native to southwestern Morocco. The cosmetic grade sold here is distinct from the roasted, culinary grade used in food: it is produced from unroasted kernels and intended for topical use.",
      fr: "L'huile d'argan est extraite des amandons de l'arganier (Argania spinosa), une espèce endémique du sud-ouest marocain. La qualité cosmétique proposée ici se distingue de la qualité alimentaire torréfiée : elle provient d'amandons non torréfiés et est destinée à un usage cutané.",
      ar: "يُستخرج زيت الأركان من نوى شجرة الأركان (Argania spinosa)، وهي نوع مستوطن في جنوب غرب المغرب. تختلف الدرجة التجميلية المعروضة هنا عن الدرجة الغذائية المحمّصة: فهي تُنتج من نوى غير محمّصة ومخصصة للاستخدام الموضعي.",
    },
    culturalContext: {
      en: "Argan oil extraction has long been associated with women's cooperatives in the Souss-Massa region, traditionally using hand-cracking and stone-grinding methods, with mechanical cold-pressing now common for cosmetic-grade production.",
      fr: "L'extraction de l'huile d'argan est historiquement liée aux coopératives féminines de la région du Souss-Massa, utilisant traditionnellement le concassage manuel et la mouture à la meule de pierre ; la pression mécanique à froid est aujourd'hui courante pour la qualité cosmétique.",
      ar: "ارتبط استخراج زيت الأركان تاريخياً بالتعاونيات النسائية في منطقة سوس ماسة، باستخدام الكسر اليدوي والطحن بالحجر تقليدياً، بينما أصبح الضغط البارد الميكانيكي شائعاً اليوم لإنتاج الدرجة التجميلية.",
    },
    composition: {
      en: "100% Argania Spinosa Kernel Oil (cosmetic grade, unroasted). Full INCI declaration and a certificate of analysis are provided with your quotation.",
      fr: "100 % huile d'amandons d'Argania Spinosa (qualité cosmétique, non torréfiée). La déclaration INCI complète et un certificat d'analyse sont fournis avec votre devis.",
      ar: "100% زيت نوى Argania Spinosa (درجة تجميلية، غير محمّص). يتم تقديم بيان INCI الكامل وشهادة التحليل مع عرض السعر الخاص بكم.",
    },
    characteristics: {
      en: "A light, golden-yellow oil with a mild nutty scent, rich in unsaturated fatty acids and vitamin E. Absorbs without an excessively heavy residue.",
      fr: "Une huile légère, jaune doré, à l'odeur légèrement noisetée, riche en acides gras insaturés et en vitamine E. S'absorbe sans film trop gras.",
      ar: "زيت خفيف بلون أصفر ذهبي برائحة خفيفة تشبه البندق، غني بالأحماض الدهنية غير المشبعة وفيتامين E. يمتص دون ترك طبقة دهنية ثقيلة.",
    },
    applications: {
      en: "Used as a finished leave-in product or as a carrier/active ingredient in hair serums, facial oils, body lotions, nail and cuticle treatments, and massage oil blends.",
      fr: "Utilisée en produit fini sans rinçage ou comme ingrédient porteur/actif dans les sérums capillaires, huiles de soin visage, laits pour le corps, soins des ongles et cuticules, et mélanges pour massage.",
      ar: "تُستخدم كمنتج نهائي يُترك دون شطف أو كمادة ناقلة/فعالة في أمصال الشعر، زيوت العناية بالوجه، لوشن الجسم، علاجات الأظافر والجلد المحيط بها، ومزيجات زيت التدليك.",
    },
    usage: {
      en: "For external cosmetic use. Patch-test recommended before first use, as with any botanical oil. Keep away from eyes.",
      fr: "Usage cosmétique externe uniquement. Un test cutané est recommandé avant la première utilisation, comme pour toute huile botanique. Éviter le contact avec les yeux.",
      ar: "للاستخدام التجميلي الخارجي فقط. يُنصح بإجراء اختبار حساسية قبل الاستخدام الأول، كما هو الحال مع أي زيت نباتي. يُجنب ملامسة العينين.",
    },
    packaging: {
      en: "Bulk: amber HDPE jerrycans or drums. Retail-ready and private-label: amber glass dropper bottles. Exact sizes confirmed with your quotation.",
      fr: "Vrac : bidons ou fûts en PEHD ambré. Prêt-à-vendre et marque privée : flacons compte-gouttes en verre ambré. Formats exacts confirmés avec votre devis.",
      ar: "بالجملة: عبوات أو براميل من البولي إيثيلين عالي الكثافة بلون كهرماني. جاهز للبيع والعلامة الخاصة: زجاجات قطارة زجاجية كهرمانية. الأحجام الدقيقة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Is this cosmetic or culinary argan oil?", fr: "S'agit-il d'huile d'argan cosmétique ou alimentaire ?", ar: "هل هذا زيت أركان تجميلي أم غذائي؟" },
        a: {
          en: "This listing is cosmetic-grade argan oil, produced from unroasted kernels and intended for topical use only — not a food product.",
          fr: "Cette offre concerne l'huile d'argan de qualité cosmétique, produite à partir d'amandons non torréfiés et destinée uniquement à l'usage cutané — ce n'est pas un produit alimentaire.",
          ar: "هذا المنتج هو زيت أركان بدرجة تجميلية، مُصنّع من نوى غير محمّصة ومخصص للاستخدام الموضعي فقط — وليس منتجاً غذائياً.",
        },
      },
      {
        q: { en: "What is the minimum order quantity?", fr: "Quelle est la quantité minimale de commande ?", ar: "ما هي الكمية الدنيا للطلب؟" },
        a: {
          en: "MOQ depends on the format you choose (bulk, retail-ready or private label) and is confirmed in your quotation.",
          fr: "La quantité minimale dépend du format choisi (vrac, prêt-à-vendre ou marque privée) et est confirmée dans votre devis.",
          ar: "تعتمد الكمية الدنيا على الصيغة المختارة (بالجملة، جاهز للبيع، أو علامة خاصة) ويتم تأكيدها في عرض السعر.",
        },
      },
      {
        q: { en: "Can I request a sample before ordering?", fr: "Puis-je demander un échantillon avant de commander ?", ar: "هل يمكنني طلب عينة قبل الطلب؟" },
        a: {
          en: "Yes — contact us with your intended use and destination, and we will confirm sample availability and shipping cost.",
          fr: "Oui — contactez-nous en précisant votre usage prévu et votre destination, nous confirmerons la disponibilité de l'échantillon et son coût d'expédition.",
          ar: "نعم — تواصلوا معنا مع تحديد الاستخدام المقصود والوجهة، وسنؤكد مدى توفر العينة وتكلفة الشحن.",
        },
      },
    ],
    specs: [
      { label: { en: "Botanical source", fr: "Origine botanique", ar: "المصدر النباتي" }, value: { en: "Argania Spinosa (argan tree)", fr: "Argania Spinosa (arganier)", ar: "Argania Spinosa (شجرة الأركان)" } },
      { label: { en: "Extraction", fr: "Extraction", ar: "الاستخراج" }, value: { en: "Cold-pressed, unroasted kernels", fr: "Pression à froid, amandons non torréfiés", ar: "ضغط بارد، نوى غير محمّصة" } },
      { label: { en: "Appearance", fr: "Aspect", ar: "المظهر" }, value: { en: "Light golden-yellow liquid", fr: "Liquide jaune doré clair", ar: "سائل أصفر ذهبي فاتح" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Souss-Massa region, Morocco", fr: "Région Souss-Massa, Maroc", ar: "منطقة سوس ماسة، المغرب" } },
    ],
    relatedProducts: ["prickly-pear-seed-oil", "rose-water"],
    relatedRituals: ["hair-care-ritual", "facial-care-ritual"],
    image: "/images/products/argan-oil.webp",
    imageAlt: {
      en: "Bottle of cosmetic Moroccan argan oil beside argan kernels",
      fr: "Flacon d'huile d'argan marocaine cosmétique à côté d'amandons d'argan",
      ar: "زجاجة زيت الأركان المغربي التجميلي بجانب نوى الأركان",
    },
  },
  {
    slug: "prickly-pear-seed-oil",
    category: "natural-oils",
    name: { en: "Prickly Pear Seed Oil", fr: "Huile de Pépins de Figue de Barbarie", ar: "زيت بذور التين الشوكي" },
    shortDescription: {
      en: "Cold-pressed oil from prickly pear (Opuntia ficus-indica) seeds, prized in premium facial-oil formulations.",
      fr: "Huile pressée à froid issue des pépins de figue de Barbarie (Opuntia ficus-indica), recherchée dans les formulations d'huiles de soin visage haut de gamme.",
      ar: "زيت مُستخرج بالضغط البارد من بذور التين الشوكي (Opuntia ficus-indica)، مرغوب في تركيبات زيوت العناية بالوجه الراقية.",
    },
    intro: {
      en: "Prickly pear seed oil is pressed from the tiny seeds of the Opuntia ficus-indica fruit, which grows widely across Morocco. The seeds yield a small amount of oil relative to their volume, which is why this oil typically commands a higher price than more abundant botanical oils.",
      fr: "L'huile de pépins de figue de Barbarie est extraite des minuscules graines du fruit d'Opuntia ficus-indica, largement cultivé au Maroc. Le rendement en huile par rapport au volume de graines est faible, ce qui explique un prix généralement plus élevé que d'autres huiles végétales plus abondantes.",
      ar: "يُستخرج زيت بذور التين الشوكي من البذور الصغيرة لثمرة Opuntia ficus-indica، التي تنمو على نطاق واسع في المغرب. تُنتج البذور كمية قليلة من الزيت مقارنة بحجمها، ولهذا يكون سعر هذا الزيت أعلى عادةً من زيوت نباتية أكثر وفرة.",
    },
    culturalContext: {
      en: "Prickly pear cactus has grown across Moroccan farmland and hillsides for generations; the seed oil is a more recent cosmetic-industry product built on this existing agricultural base, rather than a historic beauty tradition in itself.",
      fr: "Le figuier de Barbarie pousse depuis des générations sur les terres et collines marocaines ; l'huile de pépins est un produit cosmétique plus récent, développé à partir de cette base agricole existante, plutôt qu'une tradition beauté ancestrale en soi.",
      ar: "ينمو التين الشوكي في الأراضي الزراعية والتلال المغربية منذ أجيال؛ ويُعد زيت البذور منتجاً تجميلياً أحدث مبنياً على هذه القاعدة الزراعية القائمة، وليس تقليد جمال تاريخياً بحد ذاته.",
    },
    composition: {
      en: "100% Opuntia Ficus-Indica Seed Oil. INCI declaration and certificate of analysis provided with your quotation.",
      fr: "100 % huile de pépins d'Opuntia Ficus-Indica. Déclaration INCI et certificat d'analyse fournis avec votre devis.",
      ar: "100% زيت بذور Opuntia Ficus-Indica. يتم تقديم بيان INCI وشهادة التحليل مع عرض السعر.",
    },
    characteristics: {
      en: "A fine, fast-absorbing oil, pale yellow to golden, with a light, slightly earthy scent and a non-greasy finish.",
      fr: "Une huile fine et à absorption rapide, de couleur jaune pâle à dorée, à l'odeur légère et légèrement terreuse, au fini non gras.",
      ar: "زيت ناعم سريع الامتصاص، بلون أصفر فاتح إلى ذهبي، برائحة خفيفة ترابية قليلاً، وملمس غير دهني.",
    },
    applications: {
      en: "Primarily formulated into premium facial oils, serums and anti-aging blends; also used in hair and nail-care formulations.",
      fr: "Principalement formulée dans des huiles de soin visage haut de gamme, sérums et soins anti-âge ; également utilisée dans les soins capillaires et des ongles.",
      ar: "تُستخدم أساساً في زيوت الوجه الراقية والأمصال ومزيجات العناية المضادة للشيخوخة؛ كما تُستخدم في تركيبات العناية بالشعر والأظافر.",
    },
    usage: {
      en: "For external cosmetic use. Patch-test recommended before first use.",
      fr: "Usage cosmétique externe. Un test cutané est recommandé avant la première utilisation.",
      ar: "للاستخدام التجميلي الخارجي. يُنصح بإجراء اختبار حساسية قبل الاستخدام الأول.",
    },
    packaging: {
      en: "Bulk: amber glass or HDPE containers from 1 L. Retail-ready and private label: small amber glass dropper bottles, given typically low per-unit fill volumes. Confirmed with your quotation.",
      fr: "Vrac : contenants en verre ambré ou PEHD à partir de 1 L. Prêt-à-vendre et marque privée : petits flacons compte-gouttes en verre ambré, les volumes de remplissage étant généralement faibles. Confirmé avec votre devis.",
      ar: "بالجملة: عبوات زجاجية كهرمانية أو من البولي إيثيلين بدءاً من 1 لتر. جاهز للبيع والعلامة الخاصة: زجاجات قطارة صغيرة زجاجية كهرمانية، نظراً لأحجام التعبئة المنخفضة عادةً. يتم التأكيد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Why is prickly pear seed oil more expensive than argan oil?", fr: "Pourquoi l'huile de pépins de figue de Barbarie est-elle plus chère que l'huile d'argan ?", ar: "لماذا يُعد زيت بذور التين الشوكي أغلى من زيت الأركان؟" },
        a: {
          en: "The seeds yield a much smaller proportion of oil by weight than argan kernels, which is reflected in sourcing cost. Exact pricing is confirmed in your quotation.",
          fr: "Les graines produisent une proportion d'huile bien plus faible en poids que les amandons d'argan, ce qui se répercute sur le coût d'approvisionnement. Le prix exact est confirmé dans votre devis.",
          ar: "تُنتج البذور نسبة أقل بكثير من الزيت مقارنة بوزنها مقارنة بنوى الأركان، وهو ما ينعكس على تكلفة التوريد. يتم تأكيد السعر الدقيق في عرض السعر.",
        },
      },
      {
        q: { en: "Is this oil suitable for private label skincare lines?", fr: "Cette huile convient-elle aux gammes de soins en marque privée ?", ar: "هل هذا الزيت مناسب لخطوط العناية بالبشرة ذات العلامة الخاصة؟" },
        a: {
          en: "Yes, subject to standard private-label minimums and your formulation requirements — confirmed per project.",
          fr: "Oui, sous réserve des minimums habituels de la marque privée et de vos exigences de formulation — confirmé selon votre projet.",
          ar: "نعم، رهناً بالحد الأدنى المعتاد للعلامة الخاصة ومتطلبات التركيبة الخاصة بكم — يتم التأكيد حسب كل مشروع.",
        },
      },
    ],
    specs: [
      { label: { en: "Botanical source", fr: "Origine botanique", ar: "المصدر النباتي" }, value: { en: "Opuntia ficus-indica (prickly pear seeds)", fr: "Opuntia ficus-indica (pépins de figue de Barbarie)", ar: "Opuntia ficus-indica (بذور التين الشوكي)" } },
      { label: { en: "Extraction", fr: "Extraction", ar: "الاستخراج" }, value: { en: "Cold-pressed", fr: "Pression à froid", ar: "ضغط بارد" } },
      { label: { en: "Appearance", fr: "Aspect", ar: "المظهر" }, value: { en: "Pale yellow to golden liquid", fr: "Liquide jaune pâle à doré", ar: "سائل أصفر فاتح إلى ذهبي" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Morocco", fr: "Maroc", ar: "المغرب" } },
    ],
    relatedProducts: ["argan-oil", "ghassoul-clay"],
    relatedRituals: ["facial-care-ritual"],
    image: "/images/products/prickly-pear-seed-oil.webp",
    imageAlt: {
      en: "Small amber bottle of prickly pear seed oil",
      fr: "Petit flacon ambré d'huile de pépins de figue de Barbarie",
      ar: "زجاجة كهرمانية صغيرة لزيت بذور التين الشوكي",
    },
  },
  {
    slug: "moroccan-black-soap",
    category: "hammam-ritual",
    name: { en: "Moroccan Black Soap", fr: "Savon Noir Marocain", ar: "الصابون الأسود المغربي" },
    shortDescription: {
      en: "Traditional Beldi soap made from macerated olives, used as the first step of the Moroccan hammam exfoliation ritual.",
      fr: "Savon Beldi traditionnel à base d'olives macérées, utilisé en première étape du rituel d'exfoliation du hammam marocain.",
      ar: "صابون بلدي تقليدي يُصنع من الزيتون المخمر، يُستخدم كخطوة أولى في طقوس التقشير في الحمام المغربي.",
    },
    intro: {
      en: "Moroccan black soap (savon Beldi) is a soft, paste-like soap traditionally made from macerated black olives and olive oil. Unlike bar soap, it is applied to damp skin and left to soften the skin before scrubbing with a Kessa glove.",
      fr: "Le savon noir marocain (savon Beldi) est un savon mou, en pâte, traditionnellement élaboré à partir d'olives noires macérées et d'huile d'olive. Contrairement au savon en pain, il s'applique sur peau humide et agit avant le gommage au gant de Kessa.",
      ar: "الصابون الأسود المغربي (صابون بلدي) هو صابون طري يشبه العجينة، يُصنع تقليدياً من الزيتون الأسود المخمر وزيت الزيتون. وبخلاف الصابون الصلب، يُوضع على بشرة مبللة ويُترك ليُليّن الجلد قبل الفرك بقفاز الكيس.",
    },
    culturalContext: {
      en: "Black soap is the opening step of the traditional Moroccan hammam ritual: applied generously to wet skin and left for several minutes to loosen the skin's surface before exfoliation.",
      fr: "Le savon noir constitue l'étape d'ouverture du rituel traditionnel du hammam marocain : appliqué généreusement sur peau mouillée et laissé poser quelques minutes pour préparer l'exfoliation.",
      ar: "يُمثل الصابون الأسود الخطوة الافتتاحية في طقوس الحمام المغربي التقليدي: يُوضع بسخاء على بشرة مبللة ويُترك لعدة دقائق لتليين سطح الجلد قبل التقشير.",
    },
    composition: {
      en: "Macerated olive pulp and olive oil (Beldi-style preparation). Exact formulation, INCI declaration and any added ingredients are confirmed in the technical data sheet supplied with your quotation.",
      fr: "Pâte d'olives macérées et huile d'olive (préparation de type Beldi). La formulation exacte, la déclaration INCI et tout ingrédient ajouté sont confirmés dans la fiche technique fournie avec votre devis.",
      ar: "عجينة الزيتون المخمر وزيت الزيتون (تحضير على طريقة البلدي). يتم تأكيد التركيبة الدقيقة وبيان INCI وأي مكونات مضافة في ورقة البيانات الفنية المرفقة بعرض السعر.",
    },
    characteristics: {
      en: "A soft, dark brown to black paste with a mild olive scent. Softens visibly on contact with warm water.",
      fr: "Une pâte molle, brun foncé à noire, à l'odeur discrète d'olive. S'assouplit visiblement au contact de l'eau chaude.",
      ar: "عجينة طرية بلون بني داكن إلى أسود، برائحة زيتون خفيفة. تلين بشكل ملحوظ عند ملامسة الماء الدافئ.",
    },
    applications: {
      en: "Body exfoliation preparation for hammam and spa use; sold loose in tubs for bulk/professional use or in smaller retail-ready jars.",
      fr: "Préparation à l'exfoliation corporelle pour le hammam et le spa ; vendu en seau pour un usage professionnel/vrac ou en pots plus petits prêts-à-vendre.",
      ar: "تحضير لتقشير الجسم لاستخدامات الحمام والسبا؛ يُباع بكميات كبيرة في دلاء للاستخدام المهني/بالجملة أو في عبوات أصغر جاهزة للبيع.",
    },
    usage: {
      en: "Apply to damp skin, leave for several minutes, then rinse or exfoliate with a Kessa glove. Avoid the eye area. Not intended as a facial cleanser unless your formulation confirms suitability.",
      fr: "Appliquer sur peau humide, laisser poser quelques minutes, puis rincer ou exfolier au gant de Kessa. Éviter le contour des yeux. Non destiné au nettoyage du visage, sauf confirmation de votre formulation.",
      ar: "يُوضع على بشرة مبللة، ويُترك لعدة دقائق، ثم يُشطف أو يُستخدم مع قفاز الكيس للتقشير. يُجنب محيط العينين. لا يُستخدم كمنظف للوجه ما لم تؤكد تركيبتكم ذلك.",
    },
    packaging: {
      en: "Bulk: 1-25 kg tubs. Retail-ready and private label: smaller jars. Exact sizes and materials confirmed with your quotation.",
      fr: "Vrac : seaux de 1 à 25 kg. Prêt-à-vendre et marque privée : pots plus petits. Formats et matériaux exacts confirmés avec votre devis.",
      ar: "بالجملة: دلاء من 1 إلى 25 كجم. جاهز للبيع والعلامة الخاصة: عبوات أصغر. الأحجام والمواد الدقيقة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk tub", fr: "Seau vrac", ar: "دلو بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready jar", fr: "Pot prêt-à-vendre", ar: "عبوة جاهزة للبيع" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Is black soap the same as regular bar soap?", fr: "Le savon noir est-il identique à un savon en pain classique ?", ar: "هل الصابون الأسود هو نفسه الصابون الصلب العادي؟" },
        a: {
          en: "No. It is a soft paste applied to damp skin and left on briefly before scrubbing, rather than lathered and rinsed immediately like a bar soap.",
          fr: "Non. C'est une pâte molle appliquée sur peau humide et laissée poser brièvement avant le gommage, contrairement à un savon en pain que l'on mousse et rince immédiatement.",
          ar: "لا. إنه عجينة طرية تُوضع على بشرة مبللة وتُترك لفترة قصيرة قبل الفرك، بخلاف الصابون الصلب الذي يُرغى ويُشطف فوراً.",
        },
      },
      {
        q: { en: "Does it pair with other hammam products?", fr: "Se combine-t-il avec d'autres produits de hammam ?", ar: "هل يُستخدم مع منتجات الحمام الأخرى؟" },
        a: {
          en: "Yes — it is typically used before a Kessa glove exfoliation and often followed by Ghassoul clay. See our Hammam Essentials collection.",
          fr: "Oui — il s'utilise généralement avant l'exfoliation au gant de Kessa, souvent suivi du Ghassoul. Voir notre collection Hammam Essentiel.",
          ar: "نعم — يُستخدم عادةً قبل التقشير بقفاز الكيس، ويتبعه غالباً طين الغاسول. راجعوا مجموعة أساسيات الحمام لدينا.",
        },
      },
    ],
    specs: [
      { label: { en: "Main ingredients", fr: "Ingrédients principaux", ar: "المكونات الرئيسية" }, value: { en: "Macerated olives, olive oil", fr: "Olives macérées, huile d'olive", ar: "زيتون مخمر، زيت زيتون" } },
      { label: { en: "Texture", fr: "Texture", ar: "الملمس" }, value: { en: "Soft paste", fr: "Pâte molle", ar: "عجينة طرية" } },
      { label: { en: "Traditional use", fr: "Usage traditionnel", ar: "الاستخدام التقليدي" }, value: { en: "Hammam pre-exfoliation step", fr: "Étape préalable à l'exfoliation du hammam", ar: "خطوة ما قبل التقشير في الحمام" } },
    ],
    relatedProducts: ["moroccan-kessa-glove", "ghassoul-clay"],
    relatedRituals: ["hammam-ritual"],
    image: "/images/products/moroccan-black-soap.webp",
    imageAlt: {
      en: "Tub of traditional Moroccan black soap paste",
      fr: "Pot de pâte de savon noir marocain traditionnel",
      ar: "عبوة من عجينة الصابون الأسود المغربي التقليدي",
    },
  },
  {
    slug: "ghassoul-clay",
    category: "hammam-ritual",
    name: { en: "Ghassoul Clay", fr: "Argile Ghassoul", ar: "طين الغاسول" },
    shortDescription: {
      en: "Mineral clay mined in the Atlas Mountains, traditionally used as a gentle hammam cleanser and hair treatment.",
      fr: "Argile minérale extraite dans l'Atlas, traditionnellement utilisée comme nettoyant doux de hammam et soin capillaire.",
      ar: "طين معدني يُستخرج من جبال الأطلس، يُستخدم تقليدياً كمنظف لطيف للحمام وعلاج للشعر.",
    },
    intro: {
      en: "Ghassoul (also spelled Rhassoul) is a mineral clay mined primarily from deposits near the Atlas Mountains. It is sold as a raw lump, granules, or a fine powder, and is mixed with water before use.",
      fr: "Le Ghassoul (également orthographié Rhassoul) est une argile minérale extraite principalement de gisements proches de l'Atlas. Il est vendu brut, en granulés ou en poudre fine, et se mélange à l'eau avant usage.",
      ar: "الغاسول (يُكتب أيضاً رصول) هو طين معدني يُستخرج أساساً من رواسب قرب جبال الأطلس. يُباع كقطع خام، أو حبيبات، أو مسحوق ناعم، ويُمزج بالماء قبل الاستخدام.",
    },
    culturalContext: {
      en: "Ghassoul has long been used in Moroccan hammams as a gentle, soap-free cleanser for skin and hair, typically applied after black soap exfoliation.",
      fr: "Le Ghassoul est utilisé de longue date dans les hammams marocains comme nettoyant doux, sans savon, pour la peau et les cheveux, généralement après l'exfoliation au savon noir.",
      ar: "استُخدم الغاسول منذ زمن طويل في الحمامات المغربية كمنظف لطيف خالٍ من الصابون للبشرة والشعر، ويُستخدم عادةً بعد التقشير بالصابون الأسود.",
    },
    composition: {
      en: "Natural mineral clay (ghassoul/rhassoul deposit). Mineral composition and any processing details are confirmed in the technical data sheet supplied with your quotation.",
      fr: "Argile minérale naturelle (gisement de ghassoul/rhassoul). La composition minérale et les détails de traitement sont confirmés dans la fiche technique fournie avec votre devis.",
      ar: "طين معدني طبيعي (رواسب الغاسول). يتم تأكيد التركيب المعدني وتفاصيل المعالجة في ورقة البيانات الفنية المرفقة بعرض السعر.",
    },
    characteristics: {
      en: "An earthy, reddish-brown clay, odorless to faintly mineral-scented, sold as lumps, granules or a sieved fine powder depending on the format ordered.",
      fr: "Une argile brun-rougeâtre à l'odeur minérale discrète ou neutre, vendue en morceaux, granulés ou poudre tamisée fine selon le format commandé.",
      ar: "طين ترابي بلون بني محمر، عديم الرائحة أو ذو رائحة معدنية خفيفة، يُباع كقطع أو حبيبات أو مسحوق ناعم منخول حسب الصيغة المطلوبة.",
    },
    applications: {
      en: "Mixed with water (or rose water) into a paste for use as a hair mask, facial mask or body cleanser in hammam and spa settings.",
      fr: "Mélangé à de l'eau (ou de l'eau de rose) pour former une pâte utilisée en masque capillaire, masque visage ou nettoyant corporel en hammam et spa.",
      ar: "يُمزج بالماء (أو ماء الورد) لتكوين عجينة تُستخدم كقناع للشعر، أو قناع للوجه، أو منظف للجسم في أجواء الحمام والسبا.",
    },
    usage: {
      en: "For external use. Mix only the amount needed; avoid eye contact. We do not make detoxification or therapeutic claims for this product.",
      fr: "Usage externe. Préparer uniquement la quantité nécessaire ; éviter le contact avec les yeux. Nous ne formulons aucune allégation de détoxification ou thérapeutique pour ce produit.",
      ar: "للاستخدام الخارجي. يُحضّر فقط الكمية اللازمة؛ يُجنب ملامسة العينين. لا نُقدم أي ادعاءات بإزالة السموم أو علاجية لهذا المنتج.",
    },
    packaging: {
      en: "Bulk: 1-25 kg sacks (lump, granule or powder). Retail-ready and private label: smaller pouches or jars. Confirmed with your quotation.",
      fr: "Vrac : sacs de 1 à 25 kg (morceaux, granulés ou poudre). Prêt-à-vendre et marque privée : pochons ou pots plus petits. Confirmé avec votre devis.",
      ar: "بالجملة: أكياس من 1 إلى 25 كجم (قطع أو حبيبات أو مسحوق). جاهز للبيع والعلامة الخاصة: أكياس أو عبوات أصغر. يتم التأكيد مع عرض السعر.",
    },
    formats: [
      { id: "lump", label: { en: "Raw lump", fr: "Morceau brut", ar: "قطعة خام" } },
      { id: "powder", label: { en: "Fine powder", fr: "Poudre fine", ar: "مسحوق ناعم" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Does Ghassoul clay detoxify the skin?", fr: "Le Ghassoul détoxifie-t-il la peau ?", ar: "هل يُزيل طين الغاسول السموم من البشرة؟" },
        a: {
          en: "We do not make detoxification claims. Ghassoul is traditionally valued as a gentle, soap-free cleansing clay; its cosmetic effect is mechanical and mild cleansing rather than a medical or detox effect.",
          fr: "Nous ne formulons aucune allégation de détoxification. Le Ghassoul est traditionnellement apprécié comme argile nettoyante douce et sans savon ; son effet cosmétique relève d'un nettoyage mécanique et doux, non d'un effet médical ou détoxifiant.",
          ar: "لا نقدم ادعاءات بإزالة السموم. يُقدّر الغاسول تقليدياً كطين منظف لطيف خالٍ من الصابون؛ وتأثيره التجميلي هو تنظيف ميكانيكي لطيف وليس تأثيراً طبياً أو مزيلاً للسموم.",
        },
      },
      {
        q: { en: "Which format should I order?", fr: "Quel format commander ?", ar: "ما الصيغة التي يجب طلبها؟" },
        a: {
          en: "Powder is easier to dose and mix for finished products; raw lump is sometimes preferred for traditional hammam presentation. We can advise based on your intended use.",
          fr: "La poudre est plus simple à doser et à mélanger pour des produits finis ; le morceau brut est parfois préféré pour une présentation hammam traditionnelle. Nous pouvons vous conseiller selon votre usage.",
          ar: "المسحوق أسهل في القياس والمزج للمنتجات النهائية؛ وتُفضّل أحياناً القطعة الخام لتقديم تقليدي على طريقة الحمام. يمكننا تقديم المشورة حسب استخدامكم المقصود.",
        },
      },
    ],
    specs: [
      { label: { en: "Type", fr: "Type", ar: "النوع" }, value: { en: "Natural mineral clay", fr: "Argile minérale naturelle", ar: "طين معدني طبيعي" } },
      { label: { en: "Formats", fr: "Formats", ar: "الصيغ" }, value: { en: "Lump, granule, powder", fr: "Morceau, granulé, poudre", ar: "قطعة، حبيبات، مسحوق" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Atlas Mountains region, Morocco", fr: "Région de l'Atlas, Maroc", ar: "منطقة جبال الأطلس، المغرب" } },
    ],
    relatedProducts: ["moroccan-black-soap", "moroccan-kessa-glove"],
    relatedRituals: ["hammam-ritual", "hair-care-ritual"],
    image: "/images/products/ghassoul-clay.webp",
    imageAlt: {
      en: "Reddish-brown Ghassoul clay powder in a bowl",
      fr: "Poudre d'argile Ghassoul brun-rougeâtre dans un bol",
      ar: "مسحوق طين الغاسول البني المحمر في وعاء",
    },
  },
  {
    slug: "rose-water",
    category: "floral-waters",
    name: { en: "Moroccan Rose Water", fr: "Eau de Rose du Maroc", ar: "ماء الورد المغربي" },
    shortDescription: {
      en: "Floral water produced from Damask roses grown in the Dades Valley, used as a toner, fragrance component and formulation base.",
      fr: "Eau florale issue de roses de Damas cultivées dans la vallée du Dadès, utilisée comme tonique, composant de parfumerie et base de formulation.",
      ar: "ماء زهري يُنتج من ورد الدمشقي المزروع في وادي دادس، يُستخدم كمقوٍّ للبشرة ومكوّن عطري وقاعدة للتركيبات.",
    },
    intro: {
      en: "Rose water is a floral hydrosol associated with the Dades Valley rose-growing region of Morocco. We confirm with each shipment whether a given batch is a true steam-distilled hydrosol or a formulated floral water, and state this clearly on the product documentation.",
      fr: "L'eau de rose est un hydrolat floral associé à la région rosicole de la vallée du Dadès au Maroc. Nous confirmons pour chaque lot s'il s'agit d'un véritable hydrolat obtenu par distillation à la vapeur ou d'une eau florale formulée, et l'indiquons clairement sur la documentation produit.",
      ar: "ماء الورد هو ماء زهري مرتبط بمنطقة زراعة الورد في وادي دادس بالمغرب. نؤكد مع كل شحنة ما إذا كانت الدفعة ماءً زهرياً حقيقياً مقطراً بالبخار أو ماءً زهرياً مركّباً، ونوضح ذلك بجلاء في وثائق المنتج.",
    },
    culturalContext: {
      en: "Rose water from the Dades Valley ('Valley of Roses') has a long regional reputation in Moroccan beauty and culinary use, traditionally produced by steam distillation of Rosa damascena petals.",
      fr: "L'eau de rose de la vallée du Dadès (« vallée des roses ») jouit d'une réputation régionale ancienne dans la beauté et la cuisine marocaines, traditionnellement obtenue par distillation à la vapeur des pétales de Rosa damascena.",
      ar: "يتمتع ماء الورد من وادي دادس ('وادي الورود') بسمعة إقليمية عريقة في مجالي الجمال والطهي المغربي، ويُنتج تقليدياً بالتقطير البخاري لبتلات الورد الدمشقي.",
    },
    composition: {
      en: "Rosa Damascena Flower Water. Whether a preservative is used, and the alcohol content (if any), are confirmed on the technical data sheet supplied with your quotation.",
      fr: "Eau florale de Rosa Damascena. La présence éventuelle d'un conservateur et la teneur en alcool sont confirmées sur la fiche technique fournie avec votre devis.",
      ar: "ماء زهرة الورد الدمشقي (Rosa Damascena). يتم تأكيد استخدام أي مادة حافظة ونسبة الكحول إن وجدت في ورقة البيانات الفنية المرفقة بعرض السعر.",
    },
    characteristics: {
      en: "A clear to faintly pink-tinted liquid with a natural rose scent, light in texture.",
      fr: "Un liquide clair à légèrement rosé, au parfum naturel de rose, de texture légère.",
      ar: "سائل شفاف إلى وردي خفيف، برائحة ورد طبيعية، بقوام خفيف.",
    },
    applications: {
      en: "Used as a facial toner, in formulated skincare and haircare, as a Ghassoul clay mixing liquid, and in fragrance applications.",
      fr: "Utilisée comme tonique visage, dans les formulations de soins pour la peau et les cheveux, comme liquide de préparation du Ghassoul, et en parfumerie.",
      ar: "تُستخدم كمقوٍّ للوجه، في تركيبات العناية بالبشرة والشعر، كسائل لتحضير الغاسول، وفي التطبيقات العطرية.",
    },
    usage: {
      en: "For external cosmetic use. Patch-test recommended before first use on sensitive skin.",
      fr: "Usage cosmétique externe. Un test cutané est recommandé avant la première utilisation sur peau sensible.",
      ar: "للاستخدام التجميلي الخارجي. يُنصح بإجراء اختبار حساسية قبل الاستخدام الأول على البشرة الحساسة.",
    },
    packaging: {
      en: "Bulk: containers from 5 L. Retail-ready and private label: spray or flat-top bottles. Exact sizes confirmed with your quotation.",
      fr: "Vrac : contenants à partir de 5 L. Prêt-à-vendre et marque privée : flacons spray ou à bouchon plat. Formats exacts confirmés avec votre devis.",
      ar: "بالجملة: عبوات بدءاً من 5 لتر. جاهز للبيع والعلامة الخاصة: زجاجات رذاذ أو ذات غطاء مسطح. الأحجام الدقيقة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Is this a true distilled hydrosol?", fr: "S'agit-il d'un véritable hydrolat distillé ?", ar: "هل هذا هيدروسول مقطر حقيقي؟" },
        a: {
          en: "We confirm the exact production method — steam-distilled hydrosol or formulated floral water — on the technical data sheet for each batch, rather than assuming one or the other.",
          fr: "Nous confirmons la méthode de production exacte — hydrolat distillé à la vapeur ou eau florale formulée — sur la fiche technique de chaque lot, plutôt que de présumer de l'une ou l'autre.",
          ar: "نؤكد طريقة الإنتاج الدقيقة — هيدروسول مقطر بالبخار أو ماء زهري مركّب — في ورقة البيانات الفنية لكل دفعة، بدلاً من افتراض إحداهما.",
        },
      },
      {
        q: { en: "Is it alcohol-free?", fr: "Est-elle sans alcool ?", ar: "هل هو خالٍ من الكحول؟" },
        a: {
          en: "Alcohol content is confirmed per batch on the technical data sheet rather than assumed.",
          fr: "La teneur en alcool est confirmée par lot sur la fiche technique, et non présumée.",
          ar: "يتم تأكيد نسبة الكحول لكل دفعة في ورقة البيانات الفنية بدلاً من افتراضها.",
        },
      },
    ],
    specs: [
      { label: { en: "Botanical source", fr: "Origine botanique", ar: "المصدر النباتي" }, value: { en: "Rosa damascena (Damask rose)", fr: "Rosa damascena (rose de Damas)", ar: "الورد الدمشقي (Rosa damascena)" } },
      { label: { en: "Appearance", fr: "Aspect", ar: "المظهر" }, value: { en: "Clear to faintly pink liquid", fr: "Liquide clair à légèrement rosé", ar: "سائل شفاف إلى وردي خفيف" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Dades Valley region, Morocco", fr: "Région de la vallée du Dadès, Maroc", ar: "منطقة وادي دادس، المغرب" } },
    ],
    relatedProducts: ["ghassoul-clay", "argan-oil"],
    relatedRituals: ["facial-care-ritual"],
    image: "/images/products/rose-water.webp",
    imageAlt: {
      en: "Bottle of Moroccan rose water with fresh rose petals",
      fr: "Flacon d'eau de rose marocaine avec des pétales de rose fraîches",
      ar: "زجاجة ماء الورد المغربي مع بتلات ورد طازجة",
    },
  },
  {
    slug: "blue-nila",
    category: "traditional-powders",
    name: { en: "Blue Nila — Powder & Stone", fr: "Nila Bleu — Poudre & Pierre", ar: "النيلة الزرقاء — مسحوق وحجر" },
    shortDescription: {
      en: "Traditional Moroccan Nila, available as a fine powder or as the compressed stone format, used in traditional colour-cosmetic and hammam preparations.",
      fr: "Nila marocain traditionnel, disponible en poudre fine ou en pierre compressée, utilisé dans les préparations traditionnelles de cosmétique colorée et de hammam.",
      ar: "النيلة المغربية التقليدية، متوفرة كمسحوق ناعم أو كحجر مضغوط، تُستخدم في التحضيرات التقليدية لمستحضرات التجميل الملونة والحمام.",
    },
    intro: {
      en: "Nila is sold in two distinct physical formats: a fine powder, and a compressed stone block that is rubbed on a wet surface to release pigment. We do not assume the two formats share an identical composition — each is documented separately.",
      fr: "Le Nila est vendu sous deux formats physiques distincts : une poudre fine et un bloc de pierre compressée que l'on frotte sur une surface humide pour libérer le pigment. Nous ne présumons pas que les deux formats partagent une composition identique — chacun est documenté séparément.",
      ar: "تُباع النيلة بصيغتين فيزيائيتين مختلفتين: مسحوق ناعم، وكتلة حجرية مضغوطة تُفرك على سطح مبلل لإطلاق الصبغة. لا نفترض أن الصيغتين تتشاركان تركيبة متطابقة — يتم توثيق كل منهما بشكل منفصل.",
    },
    culturalContext: {
      en: "Nila has a traditional place in Moroccan beauty culture as a colouring and brightening preparation, often used around the eyes and in traditional make-up routines; it is also found in some hammam preparations.",
      fr: "Le Nila occupe une place traditionnelle dans la culture beauté marocaine en tant que préparation colorante et illuminatrice, souvent utilisée autour des yeux et dans les routines de maquillage traditionnel ; on le retrouve aussi dans certaines préparations de hammam.",
      ar: "تحتل النيلة مكانة تقليدية في ثقافة الجمال المغربية كتحضير ملوّن ومنير، تُستخدم غالباً حول العينين وفي روتينات المكياج التقليدي؛ كما توجد في بعض تحضيرات الحمام.",
    },
    composition: {
      en: "Composition is confirmed per format and batch on the technical data sheet; we do not identify Nila as a specific botanical or mineral ingredient without documentation, and we do not publish skin-whitening or melasma-treatment claims.",
      fr: "La composition est confirmée par format et par lot sur la fiche technique ; nous n'identifions pas le Nila comme un ingrédient botanique ou minéral précis sans documentation, et nous ne publions aucune allégation de blanchiment de la peau ou de traitement du mélasma.",
      ar: "يتم تأكيد التركيبة حسب الصيغة والدفعة في ورقة البيانات الفنية؛ لا نحدد النيلة كمكوّن نباتي أو معدني معين دون توثيق، ولا ننشر أي ادعاءات بتبييض البشرة أو علاج الكلف.",
    },
    characteristics: {
      en: "Powder: a fine, deep blue-black powder. Stone: a solid, compressed block of the same pigment family, used by rubbing on a dampened surface rather than mixing as a powder.",
      fr: "Poudre : une poudre fine, bleu-noir profond. Pierre : un bloc solide et compressé de la même famille de pigment, utilisé en frottant sur une surface humidifiée plutôt qu'en mélange.",
      ar: "المسحوق: مسحوق ناعم بلون أزرق-أسود داكن. الحجر: كتلة صلبة مضغوطة من نفس عائلة الصبغة، تُستخدم بالفرك على سطح مبلل بدلاً من المزج كمسحوق.",
    },
    applications: {
      en: "Traditional colour-cosmetic and hammam preparations, and private-label colour-cosmetic development where composition and intended use have been verified for the specific application.",
      fr: "Préparations traditionnelles de cosmétique colorée et de hammam, et développement de cosmétique colorée en marque privée lorsque la composition et l'usage prévu ont été vérifiés pour l'application spécifique.",
      ar: "تحضيرات تقليدية لمستحضرات التجميل الملونة والحمام، وتطوير مستحضرات تجميل ملونة بعلامة خاصة عند التحقق من التركيبة والاستخدام المقصود للتطبيق المحدد.",
    },
    usage: {
      en: "For external cosmetic use only, in the applications confirmed on the product's technical data sheet. We make no skin-whitening, melasma-treatment or heavy-metal-free claims.",
      fr: "Usage cosmétique externe uniquement, dans les applications confirmées sur la fiche technique du produit. Nous ne formulons aucune allégation de blanchiment de la peau, de traitement du mélasma ou d'absence de métaux lourds.",
      ar: "للاستخدام التجميلي الخارجي فقط، ضمن التطبيقات المؤكدة في ورقة البيانات الفنية للمنتج. لا نقدم أي ادعاءات بتبييض البشرة أو علاج الكلف أو الخلو من المعادن الثقيلة.",
    },
    packaging: {
      en: "Powder: bulk sacks or retail-ready pouches/jars. Stone: sold by piece, individually or boxed. Private-label packaging confirmed with your quotation.",
      fr: "Poudre : sacs en vrac ou pochons/pots prêts-à-vendre. Pierre : vendue à la pièce, à l'unité ou en coffret. Conditionnement marque privée confirmé avec votre devis.",
      ar: "المسحوق: أكياس بالجملة أو أكياس/عبوات جاهزة للبيع. الحجر: يُباع بالقطعة، فردياً أو في علبة. تعبئة العلامة الخاصة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "powder", label: { en: "Nila Powder", fr: "Poudre de Nila", ar: "مسحوق النيلة" } },
      { id: "stone", label: { en: "Nila Stone", fr: "Pierre de Nila", ar: "حجر النيلة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "What is the difference between Nila powder and Nila stone?", fr: "Quelle est la différence entre la poudre et la pierre de Nila ?", ar: "ما الفرق بين مسحوق النيلة وحجر النيلة؟" },
        a: {
          en: "They are two different physical presentations of the same pigment family. Powder is loose and mixed; stone is a solid block rubbed on a wet surface to release pigment. See the comparison table on this page.",
          fr: "Ce sont deux présentations physiques différentes de la même famille de pigment. La poudre est libre et se mélange ; la pierre est un bloc solide que l'on frotte sur une surface humide pour libérer le pigment. Voir le tableau comparatif sur cette page.",
          ar: "هما عرضان فيزيائيان مختلفان لنفس عائلة الصبغة. المسحوق سائب ويُمزج؛ والحجر كتلة صلبة تُفرك على سطح مبلل لإطلاق الصبغة. راجعوا جدول المقارنة في هذه الصفحة.",
        },
      },
      {
        q: { en: "Does Nila lighten or whiten the skin?", fr: "Le Nila éclaircit-il ou blanchit-il la peau ?", ar: "هل تُفتّح النيلة أو تُبيّض البشرة؟" },
        a: {
          en: "We do not make skin-whitening or melasma-treatment claims for this product. It is positioned as a traditional colour-cosmetic and hammam ingredient.",
          fr: "Nous ne formulons aucune allégation de blanchiment de la peau ou de traitement du mélasma pour ce produit. Il est positionné comme un ingrédient traditionnel de cosmétique colorée et de hammam.",
          ar: "لا نقدم أي ادعاءات بتبييض البشرة أو علاج الكلف لهذا المنتج. يُصنّف كمكوّن تقليدي لمستحضرات التجميل الملونة والحمام.",
        },
      },
    ],
    specs: [
      { label: { en: "Formats", fr: "Formats", ar: "الصيغ" }, value: { en: "Powder, compressed stone", fr: "Poudre, pierre compressée", ar: "مسحوق، حجر مضغوط" } },
      { label: { en: "Color", fr: "Couleur", ar: "اللون" }, value: { en: "Deep blue-black", fr: "Bleu-noir profond", ar: "أزرق-أسود داكن" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Morocco", fr: "Maroc", ar: "المغرب" } },
    ],
    relatedProducts: ["aker-fassi-powder"],
    relatedRituals: ["colour-cosmetics-ritual"],
    image: "/images/products/blue-nila.webp",
    imageAlt: {
      en: "Blue Nila powder next to a compressed Nila stone",
      fr: "Poudre de Nila bleu à côté d'une pierre de Nila compressée",
      ar: "مسحوق النيلة الزرقاء بجانب حجر نيلة مضغوط",
    },
  },
  {
    slug: "aker-fassi-powder",
    category: "traditional-powders",
    name: { en: "Aker Fassi Powder", fr: "Poudre d'Aker Fassi", ar: "مسحوق عكر فاسي" },
    shortDescription: {
      en: "Traditional Moroccan colour-cosmetic powder, used historically to add warmth to the cheeks and lips.",
      fr: "Poudre cosmétique colorée traditionnelle marocaine, utilisée historiquement pour apporter de la chaleur aux joues et aux lèvres.",
      ar: "مسحوق تجميلي ملوّن تقليدي مغربي، استُخدم تاريخياً لإضفاء دفء على الخدين والشفاه.",
    },
    intro: {
      en: "Aker Fassi is a traditional reddish powder used in Moroccan beauty culture. We confirm the exact composition and intended cosmetic use per batch rather than assuming a fixed ingredient list.",
      fr: "L'Aker Fassi est une poudre rougeâtre traditionnelle utilisée dans la culture beauté marocaine. Nous confirmons la composition exacte et l'usage cosmétique prévu par lot plutôt que de présumer une liste d'ingrédients fixe.",
      ar: "عكر فاسي هو مسحوق أحمر تقليدي يُستخدم في ثقافة الجمال المغربية. نؤكد التركيبة الدقيقة والاستخدام التجميلي المقصود لكل دفعة بدلاً من افتراض قائمة مكونات ثابتة.",
    },
    culturalContext: {
      en: "Historically associated with Fez (hence 'Fassi'), this powder has traditionally been used as a cheek and lip colourant, and is the raw material behind the Matliya clay-pot presentation.",
      fr: "Historiquement associée à Fès (d'où « Fassi »), cette poudre a traditionnellement servi de colorant pour joues et lèvres, et constitue la matière première de la présentation en pot d'argile Matliya.",
      ar: "ارتبط هذا المسحوق تاريخياً بمدينة فاس (ومن هنا جاء اسم 'فاسي')، واستُخدم تقليدياً كملوّن للخدين والشفاه، وهو المادة الخام وراء عرض وعاء الطين 'مطلية'.",
    },
    composition: {
      en: "Composition confirmed per batch on the technical data sheet; we do not assume specific mineral or botanical ingredients without documentation.",
      fr: "Composition confirmée par lot sur la fiche technique ; nous ne présumons aucun ingrédient minéral ou botanique précis sans documentation.",
      ar: "يتم تأكيد التركيبة لكل دفعة في ورقة البيانات الفنية؛ لا نفترض مكونات معدنية أو نباتية محددة دون توثيق.",
    },
    characteristics: {
      en: "A fine, reddish-brown powder, typically mixed with a liquid (such as rose water or oil) before application.",
      fr: "Une poudre fine, brun-rougeâtre, généralement mélangée à un liquide (eau de rose ou huile) avant application.",
      ar: "مسحوق ناعم بلون بني محمر، يُمزج عادةً بسائل (كماء الورد أو الزيت) قبل الاستخدام.",
    },
    applications: {
      en: "Traditional cheek and lip colour preparations, and as the base ingredient for the Aker Fassi Matliya clay-pot format.",
      fr: "Préparations traditionnelles colorantes pour joues et lèvres, et comme ingrédient de base du format en pot d'argile Matliya.",
      ar: "تحضيرات تقليدية لتلوين الخدين والشفاه، وكمكوّن أساسي لصيغة وعاء الطين 'مطلية'.",
    },
    usage: {
      en: "For external cosmetic use as confirmed on the technical data sheet. Patch-test recommended before first use.",
      fr: "Usage cosmétique externe selon la fiche technique. Un test cutané est recommandé avant la première utilisation.",
      ar: "للاستخدام التجميلي الخارجي وفق ورقة البيانات الفنية. يُنصح بإجراء اختبار حساسية قبل الاستخدام الأول.",
    },
    packaging: {
      en: "Bulk sacks or retail-ready pouches. Private-label packaging confirmed with your quotation.",
      fr: "Sacs en vrac ou pochons prêts-à-vendre. Conditionnement marque privée confirmé avec votre devis.",
      ar: "أكياس بالجملة أو أكياس جاهزة للبيع. تعبئة العلامة الخاصة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "How is Aker Fassi traditionally applied?", fr: "Comment l'Aker Fassi s'applique-t-il traditionnellement ?", ar: "كيف يُستخدم عكر فاسي تقليدياً؟" },
        a: {
          en: "It is typically mixed with a liquid such as rose water or oil into a paste, then applied to the cheeks or lips.",
          fr: "Il est généralement mélangé à un liquide tel que l'eau de rose ou une huile pour former une pâte, puis appliqué sur les joues ou les lèvres.",
          ar: "يُمزج عادةً بسائل مثل ماء الورد أو زيت لتكوين عجينة، ثم يُوضع على الخدين أو الشفاه.",
        },
      },
    ],
    specs: [
      { label: { en: "Color", fr: "Couleur", ar: "اللون" }, value: { en: "Reddish-brown", fr: "Brun-rougeâtre", ar: "بني محمر" } },
      { label: { en: "Traditional origin", fr: "Origine traditionnelle", ar: "الأصل التقليدي" }, value: { en: "Associated with Fez, Morocco", fr: "Associée à Fès, Maroc", ar: "مرتبط بفاس، المغرب" } },
    ],
    relatedProducts: ["blue-nila"],
    relatedRituals: ["colour-cosmetics-ritual"],
    image: "/images/products/aker-fassi-powder.webp",
    imageAlt: {
      en: "Reddish Aker Fassi powder in a small dish",
      fr: "Poudre rougeâtre d'Aker Fassi dans un petit plat",
      ar: "مسحوق عكر فاسي الأحمر في وعاء صغير",
    },
  },
  {
    slug: "sidr-powder",
    category: "traditional-powders",
    name: { en: "Sidr Powder", fr: "Poudre de Sidr", ar: "مسحوق السدر" },
    shortDescription: {
      en: "Powdered leaves of the Ziziphus lotus tree, used in traditional Moroccan hair care.",
      fr: "Poudre de feuilles de Ziziphus lotus, utilisée dans les soins capillaires traditionnels marocains.",
      ar: "مسحوق أوراق شجرة السدر (Ziziphus lotus)، يُستخدم في العناية التقليدية بالشعر المغربية.",
    },
    intro: {
      en: "Sidr powder is made from the dried, ground leaves of Ziziphus lotus. It is traditionally mixed into a paste with water and used as a hair treatment.",
      fr: "La poudre de Sidr est fabriquée à partir des feuilles séchées et broyées de Ziziphus lotus. Elle est traditionnellement mélangée à de l'eau en pâte et utilisée en soin capillaire.",
      ar: "يُصنع مسحوق السدر من أوراق شجرة Ziziphus lotus المجففة والمطحونة. يُمزج تقليدياً بالماء لتكوين عجينة تُستخدم كعلاج للشعر.",
    },
    culturalContext: {
      en: "Sidr leaf powder has a long tradition in Moroccan and wider regional hair-care practice, typically applied as a pre-wash hair mask.",
      fr: "La poudre de feuilles de Sidr jouit d'une longue tradition dans les soins capillaires marocains et régionaux, généralement appliquée en masque avant le lavage.",
      ar: "يتمتع مسحوق أوراق السدر بتقليد عريق في العناية بالشعر المغربية والإقليمية بوجه عام، ويُطبق عادةً كقناع للشعر قبل الغسيل.",
    },
    composition: {
      en: "Ziziphus lotus leaf powder. Species and preparation confirmed on the technical data sheet.",
      fr: "Poudre de feuilles de Ziziphus lotus. L'espèce et la préparation sont confirmées sur la fiche technique.",
      ar: "مسحوق أوراق Ziziphus lotus. يتم تأكيد النوع والتحضير في ورقة البيانات الفنية.",
    },
    characteristics: {
      en: "A fine, light green-grey powder with a mild herbal scent.",
      fr: "Une poudre fine, vert-gris clair, à l'odeur herbacée légère.",
      ar: "مسحوق ناعم بلون أخضر رمادي فاتح برائحة عشبية خفيفة.",
    },
    applications: {
      en: "Mixed into a paste with water for pre-wash hair treatments; also used in some traditional hammam hair-care routines.",
      fr: "Mélangée à de l'eau en pâte pour des soins capillaires avant lavage ; également utilisée dans certaines routines capillaires traditionnelles de hammam.",
      ar: "تُمزج بالماء لتكوين عجينة لعلاجات الشعر قبل الغسيل؛ كما تُستخدم في بعض روتينات العناية بالشعر التقليدية في الحمام.",
    },
    usage: {
      en: "For external hair and scalp use. Patch-test recommended before first use.",
      fr: "Usage externe pour cheveux et cuir chevelu. Un test cutané est recommandé avant la première utilisation.",
      ar: "للاستخدام الخارجي على الشعر وفروة الرأس. يُنصح بإجراء اختبار حساسية قبل الاستخدام الأول.",
    },
    packaging: {
      en: "Bulk sacks or retail-ready pouches. Private-label packaging confirmed with your quotation.",
      fr: "Sacs en vrac ou pochons prêts-à-vendre. Conditionnement marque privée confirmé avec votre devis.",
      ar: "أكياس بالجملة أو أكياس جاهزة للبيع. تعبئة العلامة الخاصة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "How is Sidr powder traditionally used?", fr: "Comment la poudre de Sidr s'utilise-t-elle traditionnellement ?", ar: "كيف يُستخدم مسحوق السدر تقليدياً؟" },
        a: {
          en: "It is typically mixed with water into a paste and applied to the hair and scalp before washing.",
          fr: "Elle est généralement mélangée à de l'eau en pâte et appliquée sur les cheveux et le cuir chevelu avant le lavage.",
          ar: "يُمزج عادةً بالماء لتكوين عجينة وتُوضع على الشعر وفروة الرأس قبل الغسيل.",
        },
      },
      {
        q: { en: "Can it be combined with Henna?", fr: "Peut-elle être combinée au Henné ?", ar: "هل يمكن دمجه مع الحناء؟" },
        a: {
          en: "Some traditional routines combine Sidr with other hair powders; we recommend confirming any combination suits your specific formulation or routine.",
          fr: "Certaines routines traditionnelles combinent le Sidr à d'autres poudres capillaires ; nous recommandons de vérifier qu'une combinaison convient à votre formulation ou routine spécifique.",
          ar: "تجمع بعض الروتينات التقليدية بين السدر ومساحيق شعر أخرى؛ نوصي بالتأكد من ملاءمة أي مزيج لتركيبتكم أو روتينكم الخاص.",
        },
      },
    ],
    specs: [
      { label: { en: "Botanical source", fr: "Origine botanique", ar: "المصدر النباتي" }, value: { en: "Ziziphus lotus (Sidr leaf)", fr: "Ziziphus lotus (feuille de Sidr)", ar: "Ziziphus lotus (ورقة السدر)" } },
      { label: { en: "Color", fr: "Couleur", ar: "اللون" }, value: { en: "Light green-grey", fr: "Vert-gris clair", ar: "أخضر رمادي فاتح" } },
      { label: { en: "Origin", fr: "Origine", ar: "المنشأ" }, value: { en: "Morocco", fr: "Maroc", ar: "المغرب" } },
    ],
    relatedProducts: ["ghassoul-clay"],
    relatedRituals: ["hair-care-ritual"],
    image: "/images/products/sidr-powder.webp",
    imageAlt: {
      en: "Light green Sidr leaf powder in a bowl",
      fr: "Poudre de feuilles de Sidr vert clair dans un bol",
      ar: "مسحوق أوراق السدر الأخضر الفاتح في وعاء",
    },
  },
  {
    slug: "moroccan-kessa-glove",
    category: "hammam-ritual",
    name: { en: "Moroccan Kessa Glove", fr: "Gant de Kessa Marocain", ar: "قفاز الكيس المغربي" },
    shortDescription: {
      en: "Woven exfoliating glove used after black soap to mechanically exfoliate the skin in the hammam ritual.",
      fr: "Gant exfoliant tissé utilisé après le savon noir pour exfolier mécaniquement la peau dans le rituel du hammam.",
      ar: "قفاز تقشير منسوج يُستخدم بعد الصابون الأسود لتقشير البشرة ميكانيكياً في طقوس الحمام.",
    },
    intro: {
      en: "The Kessa glove is a textured, woven glove used to mechanically exfoliate the skin's surface after it has been softened with black soap. Exact textile composition is confirmed before publication rather than assumed.",
      fr: "Le gant de Kessa est un gant tissé et texturé utilisé pour exfolier mécaniquement la surface de la peau après son assouplissement au savon noir. La composition textile exacte est confirmée avant publication, et non présumée.",
      ar: "قفاز الكيس هو قفاز منسوج ذو ملمس خشن يُستخدم لتقشير سطح البشرة ميكانيكياً بعد تليينها بالصابون الأسود. يتم تأكيد التركيبة النسيجية الدقيقة قبل النشر وليس افتراضها.",
    },
    culturalContext: {
      en: "The Kessa glove is a central tool of the Moroccan hammam ritual, used immediately after black-soap application to lift dead skin cells.",
      fr: "Le gant de Kessa est un outil central du rituel du hammam marocain, utilisé immédiatement après l'application du savon noir pour éliminer les cellules mortes.",
      ar: "يُعد قفاز الكيس أداة أساسية في طقوس الحمام المغربي، ويُستخدم مباشرة بعد تطبيق الصابون الأسود لإزالة خلايا الجلد الميتة.",
    },
    composition: {
      en: "Woven textile glove. Exact fiber composition (e.g. viscose or other textile) confirmed on the technical data sheet supplied with your quotation.",
      fr: "Gant en textile tissé. La composition exacte des fibres (viscose ou autre textile) est confirmée sur la fiche technique fournie avec votre devis.",
      ar: "قفاز نسيجي منسوج. يتم تأكيد التركيبة الدقيقة للألياف (فسكوز أو نسيج آخر) في ورقة البيانات الفنية المرفقة بعرض السعر.",
    },
    characteristics: {
      en: "A coarse-textured, typically beige or tan glove, available in different exfoliation intensities and sizes.",
      fr: "Un gant de texture rugueuse, généralement beige ou havane, disponible en différentes intensités d'exfoliation et tailles.",
      ar: "قفاز ذو ملمس خشن، غالباً بلون بيج أو بني فاتح، متوفر بدرجات ومقاسات تقشير مختلفة.",
    },
    applications: {
      en: "Mechanical body exfoliation in hammam and spa settings, typically following black soap application and often paired with Ghassoul for rinsing.",
      fr: "Exfoliation corporelle mécanique en hammam et spa, généralement après l'application du savon noir, souvent associée au Ghassoul pour le rinçage.",
      ar: "تقشير ميكانيكي للجسم في أجواء الحمام والسبا، عادةً بعد تطبيق الصابون الأسود، ويُقترن غالباً بالغاسول للشطف.",
    },
    usage: {
      en: "Use on dampened, softened skin with moderate pressure. Rinse and air-dry after each use. Discontinue use on irritated or broken skin. We make no detoxification, cellulite-removal or therapeutic claims.",
      fr: "À utiliser sur peau humide et assouplie, avec une pression modérée. Rincer et laisser sécher à l'air après chaque usage. Cesser l'utilisation sur peau irritée ou lésée. Nous ne formulons aucune allégation de détoxification, de réduction de la cellulite ou thérapeutique.",
      ar: "يُستخدم على بشرة مبللة ومُليّنة بضغط معتدل. يُشطف ويُترك ليجف في الهواء بعد كل استخدام. يُوقف الاستخدام على البشرة المتهيجة أو المجروحة. لا نقدم أي ادعاءات بإزالة السموم أو السيلوليت أو ادعاءات علاجية.",
    },
    packaging: {
      en: "Individually packaged or sold in bulk by the piece. Custom labels and branded packaging available for private label. Confirmed with your quotation.",
      fr: "Conditionné individuellement ou vendu en vrac à la pièce. Étiquettes personnalisées et conditionnement de marque disponibles pour la marque privée. Confirmé avec votre devis.",
      ar: "يُعبأ فردياً أو يُباع بالجملة بالقطعة. تتوفر ملصقات مخصصة وتعبئة بعلامة تجارية للعلامة الخاصة. يتم التأكيد مع عرض السعر.",
    },
    formats: [
      { id: "individual", label: { en: "Individually packaged", fr: "Conditionné individuellement", ar: "معبأ فردياً" } },
      { id: "bulk", label: { en: "Bulk by piece", fr: "Vrac à la pièce", ar: "بالجملة بالقطعة" } },
      { id: "private-label", label: { en: "Private label", fr: "Marque privée", ar: "علامة خاصة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Does the Kessa glove remove cellulite?", fr: "Le gant de Kessa élimine-t-il la cellulite ?", ar: "هل يُزيل قفاز الكيس السيلوليت؟" },
        a: {
          en: "We make no cellulite-removal, detoxification or therapeutic claims. It is positioned as a mechanical exfoliation accessory.",
          fr: "Nous ne formulons aucune allégation de réduction de la cellulite, de détoxification ou thérapeutique. Il est positionné comme un accessoire d'exfoliation mécanique.",
          ar: "لا نقدم أي ادعاءات بإزالة السيلوليت أو إزالة السموم أو ادعاءات علاجية. يُصنّف كإكسسوار للتقشير الميكانيكي.",
        },
      },
      {
        q: { en: "How should the glove be cleaned?", fr: "Comment nettoyer le gant ?", ar: "كيف يُنظّف القفاز؟" },
        a: {
          en: "Rinse thoroughly with water after each use and allow to air-dry fully before the next use.",
          fr: "Rincer abondamment à l'eau après chaque usage et laisser sécher complètement à l'air avant la prochaine utilisation.",
          ar: "يُشطف جيداً بالماء بعد كل استخدام ويُترك ليجف تماماً في الهواء قبل الاستخدام التالي.",
        },
      },
    ],
    specs: [
      { label: { en: "Type", fr: "Type", ar: "النوع" }, value: { en: "Woven exfoliating glove", fr: "Gant exfoliant tissé", ar: "قفاز تقشير منسوج" } },
      { label: { en: "Typical color", fr: "Couleur habituelle", ar: "اللون المعتاد" }, value: { en: "Beige / tan", fr: "Beige / havane", ar: "بيج / بني فاتح" } },
    ],
    relatedProducts: ["moroccan-black-soap", "ghassoul-clay"],
    relatedRituals: ["hammam-ritual"],
    image: "/images/products/moroccan-kessa-glove.webp",
    imageAlt: {
      en: "Woven Moroccan Kessa exfoliating glove",
      fr: "Gant exfoliant marocain Kessa tissé",
      ar: "قفاز الكيس المغربي المنسوج للتقشير",
    },
  },
  {
    slug: "tabrima-powder",
    category: "traditional-powders",
    name: { en: "Moroccan Tabrima Powder", fr: "Poudre de Tabrima Marocaine", ar: "مسحوق التبريمة المغربي" },
    shortDescription: {
      en: "Traditional herbal hammam powder, mixed into a paste and used as a body treatment within the hammam ritual.",
      fr: "Poudre végétale traditionnelle de hammam, mélangée en pâte et utilisée en soin du corps dans le rituel du hammam.",
      ar: "مسحوق عشبي تقليدي للحمام، يُمزج لتكوين عجينة ويُستخدم كعلاج للجسم ضمن طقوس الحمام.",
    },
    intro: {
      en: "Tabrima is a traditional Moroccan hammam preparation made from a blend of botanical powders. Recipes vary between producers, so we confirm and document the specific blend supplied rather than presenting a single universal formula.",
      fr: "La Tabrima est une préparation traditionnelle marocaine de hammam, élaborée à partir d'un mélange de poudres végétales. Les recettes varient selon les producteurs ; nous confirmons et documentons le mélange précis fourni plutôt que de présenter une formule universelle unique.",
      ar: "التبريمة هي تحضير تقليدي مغربي للحمام يُصنع من مزيج من المساحيق النباتية. تختلف الوصفات بين المنتجين، لذا نؤكد ونوثق المزيج المحدد المورَّد بدلاً من تقديم صيغة عالمية واحدة.",
    },
    culturalContext: {
      en: "Tabrima has a place in traditional Moroccan hammam body-care routines, generally used as part of a broader ritual alongside black soap and Ghassoul.",
      fr: "La Tabrima occupe une place dans les routines traditionnelles de soin du corps au hammam marocain, généralement utilisée dans le cadre d'un rituel plus large aux côtés du savon noir et du Ghassoul.",
      ar: "تحتل التبريمة مكانة في روتينات العناية بالجسم التقليدية في الحمام المغربي، وتُستخدم عموماً كجزء من طقوس أوسع إلى جانب الصابون الأسود والغاسول.",
    },
    composition: {
      en: "A blend of botanical powders; the specific herbal composition of each batch is confirmed on the technical data sheet rather than assumed from a generic recipe.",
      fr: "Un mélange de poudres végétales ; la composition herbacée précise de chaque lot est confirmée sur la fiche technique plutôt que présumée d'après une recette générique.",
      ar: "مزيج من المساحيق النباتية؛ يتم تأكيد التركيبة العشبية الدقيقة لكل دفعة في ورقة البيانات الفنية بدلاً من افتراضها من وصفة عامة.",
    },
    characteristics: {
      en: "A fine, earth-toned powder with a mild herbal scent, mixed with water into a paste before use.",
      fr: "Une poudre fine, aux tons terreux, à l'odeur herbacée légère, mélangée à de l'eau en pâte avant usage.",
      ar: "مسحوق ناعم بلون ترابي، برائحة عشبية خفيفة، يُمزج بالماء لتكوين عجينة قبل الاستخدام.",
    },
    applications: {
      en: "Body treatment within the hammam ritual, typically used alongside or after black soap and Ghassoul clay.",
      fr: "Soin du corps dans le rituel du hammam, généralement utilisé avec ou après le savon noir et l'argile Ghassoul.",
      ar: "علاج للجسم ضمن طقوس الحمام، يُستخدم عادةً مع أو بعد الصابون الأسود وطين الغاسول.",
    },
    usage: {
      en: "For external use as a body paste. We make no medicinal, detoxification or skin-lightening claims.",
      fr: "Usage externe en pâte corporelle. Nous ne formulons aucune allégation médicinale, de détoxification ou d'éclaircissement de la peau.",
      ar: "للاستخدام الخارجي كعجينة للجسم. لا نقدم أي ادعاءات طبية أو بإزالة السموم أو بتفتيح البشرة.",
    },
    packaging: {
      en: "Bulk sacks or retail-ready pouches. Private-label packaging confirmed with your quotation.",
      fr: "Sacs en vrac ou pochons prêts-à-vendre. Conditionnement marque privée confirmé avec votre devis.",
      ar: "أكياس بالجملة أو أكياس جاهزة للبيع. تعبئة العلامة الخاصة تُؤكد مع عرض السعر.",
    },
    formats: [
      { id: "bulk", label: { en: "Bulk", fr: "Vrac", ar: "بالجملة" } },
      { id: "retail-ready", label: { en: "Retail-ready", fr: "Prêt-à-vendre", ar: "جاهز للبيع بالتجزئة" } },
    ],
    privateLabelAvailable: true,
    faqs: [
      {
        q: { en: "Is there one universal Tabrima recipe?", fr: "Existe-t-il une recette universelle de Tabrima ?", ar: "هل توجد وصفة عالمية واحدة للتبريمة؟" },
        a: {
          en: "No — recipes vary between producers. We document the specific composition of each batch rather than presenting a single fixed formula.",
          fr: "Non — les recettes varient selon les producteurs. Nous documentons la composition précise de chaque lot plutôt que de présenter une formule fixe unique.",
          ar: "لا — تختلف الوصفات بين المنتجين. نوثق التركيبة الدقيقة لكل دفعة بدلاً من تقديم صيغة ثابتة واحدة.",
        },
      },
    ],
    specs: [
      { label: { en: "Type", fr: "Type", ar: "النوع" }, value: { en: "Blend of botanical powders", fr: "Mélange de poudres végétales", ar: "مزيج من المساحيق النباتية" } },
      { label: { en: "Traditional use", fr: "Usage traditionnel", ar: "الاستخدام التقليدي" }, value: { en: "Hammam body treatment", fr: "Soin du corps au hammam", ar: "علاج الجسم في الحمام" } },
    ],
    relatedProducts: ["moroccan-black-soap", "ghassoul-clay"],
    relatedRituals: ["hammam-ritual"],
    image: "/images/products/tabrima-powder.webp",
    imageAlt: {
      en: "Earth-toned Tabrima hammam powder in a bowl",
      fr: "Poudre de hammam Tabrima aux tons terreux dans un bol",
      ar: "مسحوق التبريمة للحمام بلون ترابي في وعاء",
    },
  },
];
