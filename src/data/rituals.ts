import type { LocalizedText } from "./types";

export interface Ritual {
  slug: string;
  name: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  steps: LocalizedText[];
  precautions: LocalizedText;
  products: string[];
  image: string;
  imageAlt: LocalizedText;
}

export const rituals: Ritual[] = [
  {
    slug: "hammam-ritual",
    image: "/images/rituals/hammam-ritual.webp",
    imageAlt: { en: "Handcrafted carved terracotta tool used in Moroccan hammam care", fr: "Outil en terre cuite sculpté à la main utilisé dans les soins du hammam marocain", ar: "أداة من الطين الطرقي منحوتة يدويًا تُستخدم في العناية بالحمام المغربي" },
    name: { en: "The Moroccan Hammam Ritual", fr: "Le Rituel du Hammam Marocain", ar: "طقوس الحمام المغربي" },
    summary: {
      en: "The traditional Moroccan steam-bath exfoliation sequence, built around black soap, mechanical exfoliation and clay cleansing.",
      fr: "La séquence traditionnelle d'exfoliation au bain de vapeur marocain, articulée autour du savon noir, de l'exfoliation mécanique et du nettoyage à l'argile.",
      ar: "التسلسل التقليدي للتقشير في الحمام المغربي البخاري، المبني على الصابون الأسود، والتقشير الميكانيكي، والتنظيف بالطين.",
    },
    context: {
      en: "The hammam is a communal steam bath found across Morocco, traditionally visited for both cleansing and social ritual. The beauty sequence practiced there has been passed down through generations and typically follows a consistent order.",
      fr: "Le hammam est un bain de vapeur collectif présent dans tout le Maroc, traditionnellement fréquenté à la fois pour le nettoyage et le rituel social. La séquence beauté qui s'y pratique s'est transmise de génération en génération et suit généralement un ordre constant.",
      ar: "الحمام هو حمام بخاري جماعي منتشر في جميع أنحاء المغرب، يُزار تقليدياً لأغراض التنظيف والطقوس الاجتماعية. انتقل تسلسل الجمال المُمارس فيه عبر الأجيال، ويتبع عادةً ترتيباً ثابتاً.",
    },
    steps: [
      { en: "Steam the skin to soften it.", fr: "Faire chauffer la peau à la vapeur pour l'assouplir.", ar: "تبخير البشرة لتليينها." },
      { en: "Apply black soap generously and leave for several minutes.", fr: "Appliquer généreusement le savon noir et laisser poser quelques minutes.", ar: "وضع الصابون الأسود بسخاء وتركه لعدة دقائق." },
      { en: "Exfoliate with a Kessa glove using moderate pressure.", fr: "Exfolier avec un gant de Kessa en appliquant une pression modérée.", ar: "التقشير بقفاز الكيس بضغط معتدل." },
      { en: "Rinse, then apply Ghassoul clay or Tabrima as a finishing cleanse.", fr: "Rincer, puis appliquer l'argile Ghassoul ou la Tabrima en nettoyage final.", ar: "الشطف، ثم وضع طين الغاسول أو التبريمة كتنظيف نهائي." },
    ],
    precautions: {
      en: "Not recommended on broken, sunburned or irritated skin. Those with sensitive skin should moderate exfoliation pressure and frequency.",
      fr: "Non recommandé sur peau lésée, brûlée par le soleil ou irritée. Les peaux sensibles doivent modérer la pression et la fréquence d'exfoliation.",
      ar: "لا يُنصح به على البشرة المجروحة أو المحروقة بالشمس أو المتهيجة. يجب على أصحاب البشرة الحساسة تخفيف ضغط وتكرار التقشير.",
    },
    products: ["moroccan-black-soap", "moroccan-kessa-glove", "ghassoul-clay", "tabrima-powder"],
  },
  {
    slug: "hair-care-ritual",
    image: "/images/rituals/hair-care-ritual.webp",
    imageAlt: { en: "Tray of dropper bottles filled with golden Moroccan oil", fr: "Plateau de flacons compte-gouttes remplis d'huile marocaine dorée", ar: "صينية من زجاجات القطارة مملوءة بالزيت المغربي الذهبي" },
    name: { en: "Traditional Hair-Care Ritual", fr: "Rituel Capillaire Traditionnel", ar: "طقوس العناية بالشعر التقليدية" },
    summary: {
      en: "A pre-wash botanical hair treatment built around Sidr powder and finished with argan oil.",
      fr: "Un soin capillaire botanique avant lavage, articulé autour de la poudre de Sidr et terminé à l'huile d'argan.",
      ar: "علاج شعر نباتي قبل الغسيل، مبني على مسحوق السدر ومُختتم بزيت الأركان.",
    },
    context: {
      en: "Botanical hair powders such as Sidr have long been used across Morocco as a pre-wash treatment, applied as a paste before the hair is rinsed and conditioned.",
      fr: "Les poudres capillaires botaniques comme le Sidr sont utilisées de longue date au Maroc en soin avant lavage, appliquées en pâte avant rinçage et après-shampoing.",
      ar: "استُخدمت مساحيق الشعر النباتية مثل السدر منذ زمن طويل في المغرب كعلاج قبل الغسيل، تُطبق كعجينة قبل شطف الشعر وتكييفه.",
    },
    steps: [
      { en: "Mix Sidr powder with water into a smooth paste.", fr: "Mélanger la poudre de Sidr à de l'eau pour obtenir une pâte lisse.", ar: "مزج مسحوق السدر بالماء للحصول على عجينة ناعمة." },
      { en: "Apply to dry or damp hair and scalp, leave for 20-30 minutes.", fr: "Appliquer sur cheveux et cuir chevelu secs ou humides, laisser poser 20 à 30 minutes.", ar: "يُوضع على الشعر وفروة الرأس الجافة أو الرطبة، ويُترك لمدة 20-30 دقيقة." },
      { en: "Rinse thoroughly, then shampoo as usual.", fr: "Rincer abondamment, puis faire un shampoing habituel.", ar: "يُشطف جيداً، ثم يُغسل بالشامبو كالمعتاد." },
      { en: "Finish with a small amount of argan oil on damp lengths.", fr: "Terminer avec un peu d'huile d'argan sur les longueurs humides.", ar: "يُختتم بكمية صغيرة من زيت الأركان على أطراف الشعر الرطبة." },
    ],
    precautions: {
      en: "Patch-test any new botanical treatment before full application.",
      fr: "Tester tout nouveau soin botanique sur une petite zone avant application complète.",
      ar: "يُجرى اختبار حساسية لأي علاج نباتي جديد قبل التطبيق الكامل.",
    },
    products: ["sidr-powder", "argan-oil", "ghassoul-clay"],
  },
  {
    slug: "facial-care-ritual",
    image: "/images/rituals/facial-care-ritual.webp",
    imageAlt: { en: "Rows of open clay mask jars seen from above", fr: "Rangées de pots de masque à l'argile ouverts vus de dessus", ar: "صفوف من برطمانات قناع الطين المفتوحة من الأعلى" },
    name: { en: "Facial Care with Moroccan Ingredients", fr: "Soin du Visage aux Ingrédients Marocains", ar: "العناية بالوجه بالمكونات المغربية" },
    summary: {
      en: "A gentle facial routine combining rose water toning, clay or prickly-pear-oil treatment, and argan oil finishing.",
      fr: "Une routine visage douce associant tonification à l'eau de rose, soin à l'argile ou à l'huile de figue de Barbarie, et finition à l'huile d'argan.",
      ar: "روتين وجه لطيف يجمع بين التقوية بماء الورد، والعلاج بالطين أو زيت التين الشوكي، والتشطيب بزيت الأركان.",
    },
    context: {
      en: "This routine draws on ingredients with an established place in Moroccan beauty practice, adapted here into a simple sequence for facial care.",
      fr: "Cette routine s'appuie sur des ingrédients ayant une place établie dans la pratique beauté marocaine, adaptés ici en une séquence simple pour le soin du visage.",
      ar: "يعتمد هذا الروتين على مكونات لها مكانة راسخة في ممارسات الجمال المغربية، تم تكييفها هنا في تسلسل بسيط للعناية بالوجه.",
    },
    steps: [
      { en: "Mist the face with rose water to tone.", fr: "Vaporiser le visage d'eau de rose pour tonifier.", ar: "رش الوجه بماء الورد للتقوية." },
      { en: "Apply a thin Ghassoul clay mask and leave until it begins to dry.", fr: "Appliquer un masque fin d'argile Ghassoul et laisser poser jusqu'à début de séchage.", ar: "وضع قناع رقيق من طين الغاسول وتركه حتى يبدأ بالجفاف." },
      { en: "Rinse gently with lukewarm water.", fr: "Rincer délicatement à l'eau tiède.", ar: "يُشطف برفق بماء فاتر." },
      { en: "Finish with a few drops of prickly pear seed oil or argan oil.", fr: "Terminer avec quelques gouttes d'huile de figue de Barbarie ou d'huile d'argan.", ar: "يُختتم ببضع قطرات من زيت بذور التين الشوكي أو زيت الأركان." },
    ],
    precautions: {
      en: "Avoid the eye area with clay masks. Patch-test oils before full-face application.",
      fr: "Éviter le contour des yeux avec les masques à l'argile. Tester les huiles avant application complète du visage.",
      ar: "يُجنب محيط العينين عند استخدام أقنعة الطين. يُجرى اختبار حساسية للزيوت قبل تطبيقها على كامل الوجه.",
    },
    products: ["rose-water", "ghassoul-clay", "prickly-pear-seed-oil", "argan-oil"],
  },
  {
    slug: "colour-cosmetics-ritual",
    image: "/images/rituals/colour-cosmetics-ritual.webp",
    imageAlt: { en: "Close-up of natural Aker Fassi powder", fr: "Gros plan sur la poudre naturelle d'Aker Fassi", ar: "لقطة مقربة لمسحوق عكر فاسي الطبيعي" },
    name: { en: "Traditional Colour & Fragrance", fr: "Couleur et Parfum Traditionnels", ar: "اللون والعطر التقليديان" },
    summary: {
      en: "Nila and Aker Fassi powders used in traditional Moroccan colour-cosmetic routines.",
      fr: "Poudres de Nila et d'Aker Fassi utilisées dans les routines traditionnelles de cosmétique colorée marocaine.",
      ar: "مساحيق النيلة وعكر فاسي المستخدمة في روتينات مستحضرات التجميل الملونة المغربية التقليدية.",
    },
    context: {
      en: "These traditional colour-cosmetic powders have long been part of Moroccan beauty practice, each prepared and applied differently.",
      fr: "Ces poudres cosmétiques colorées traditionnelles font depuis longtemps partie de la pratique beauté marocaine, chacune préparée et appliquée différemment.",
      ar: "كانت هذه المساحيق التجميلية الملونة التقليدية جزءاً من ممارسات الجمال المغربية منذ زمن طويل، ويُحضّر ويُطبّق كل منها بطريقة مختلفة.",
    },
    steps: [
      { en: "For Aker Fassi: mix the powder with a few drops of liquid into a paste.", fr: "Pour l'Aker Fassi : mélanger la poudre à quelques gouttes de liquide pour obtenir une pâte.", ar: "لعكر فاسي: يُمزج المسحوق ببضع قطرات من سائل لتكوين عجينة." },
      { en: "For Nila stone: moisten the surface and rub gently to release pigment.", fr: "Pour la pierre de Nila : humidifier la surface et frotter doucement pour libérer le pigment.", ar: "لحجر النيلة: تُرطّب السطح ويُفرك برفق لإطلاق الصبغة." },
      { en: "Apply as desired to cheeks, lips or traditional eye preparations.", fr: "Appliquer selon le besoin sur les joues, les lèvres ou les préparations traditionnelles pour les yeux.", ar: "يُطبّق حسب الرغبة على الخدين أو الشفاه أو التحضيرات التقليدية للعينين." },
    ],
    precautions: {
      en: "Patch-test before first use, particularly near the eye area.",
      fr: "Tester sur une petite zone avant la première utilisation, en particulier près des yeux.",
      ar: "يُجرى اختبار حساسية قبل الاستخدام الأول، وبالأخص قرب منطقة العين.",
    },
    products: ["blue-nila", "aker-fassi-powder"],
  },
];
