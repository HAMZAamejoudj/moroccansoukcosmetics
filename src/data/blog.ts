import type { LocalizedText } from "./types";

export interface BlogSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface BlogPost {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: string;
  relatedProducts: string[];
  sections: BlogSection[];
  image: string;
  imageAlt: LocalizedText;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "guide-traditional-moroccan-beauty-collections",
    image: "/images/blog/guide-traditional-moroccan-beauty-collections.webp",
    imageAlt: { en: "Labelled jars of Moroccan face masks and oil dropper bottles", fr: "Pots étiquetés de masques visage marocains et flacons compte-gouttes d'huile", ar: "برطمانات مُعلَّمة لأقنعة الوجه المغربية وزجاجات قطارة الزيت" },
    date: "2026-11-10",
    title: {
      en: "A Professional Buyer's Guide to Traditional Moroccan Beauty Collections",
      fr: "Guide de l'Acheteur Professionnel pour les Collections Beauté Marocaines Traditionnelles",
      ar: "دليل المشتري المحترف لمجموعات الجمال المغربية التقليدية",
    },
    excerpt: {
      en: "How to think about assembling a coherent Moroccan beauty assortment rather than ordering unrelated products one at a time.",
      fr: "Comment concevoir un assortiment beauté marocain cohérent plutôt que de commander des produits isolés les uns après les autres.",
      ar: "كيفية التفكير في تجميع تشكيلة جمال مغربية متماسكة بدلاً من طلب منتجات غير مترابطة واحداً تلو الآخر.",
    },
    relatedProducts: ["moroccan-black-soap", "ghassoul-clay", "argan-oil"],
    sections: [
      {
        heading: { en: "Start from a ritual, not a product list", fr: "Partir d'un rituel, pas d'une liste de produits", ar: "البدء من طقوس، وليس من قائمة منتجات" },
        body: {
          en: "Buyers new to Moroccan beauty products often start by picking individual items — an oil here, a clay there — without a unifying concept. A more coherent approach is to anchor the collection around a traditional ritual, such as the hammam sequence (black soap, Kessa glove, Ghassoul clay) or a hair-care routine (Sidr powder finished with argan oil). This gives the end customer a complete, explainable experience rather than a loose assortment.",
          fr: "Les acheteurs découvrant les produits beauté marocains choisissent souvent des articles isolés — une huile ici, une argile là — sans concept unificateur. Une approche plus cohérente consiste à construire la collection autour d'un rituel traditionnel, comme la séquence du hammam (savon noir, gant de Kessa, argile Ghassoul) ou une routine capillaire (poudre de Sidr suivie d'huile d'argan). Le client final bénéficie ainsi d'une expérience complète et explicable plutôt que d'un assortiment disparate.",
          ar: "غالباً ما يبدأ المشترون الجدد في مستحضرات الجمال المغربية باختيار عناصر فردية — زيت هنا، طين هناك — دون مفهوم موحّد. النهج الأكثر تماسكاً هو بناء المجموعة حول طقوس تقليدية، مثل تسلسل الحمام (الصابون الأسود، قفاز الكيس، طين الغاسول) أو روتين العناية بالشعر (مسحوق السدر يُختتم بزيت الأركان). يمنح هذا العميل النهائي تجربة كاملة وقابلة للشرح بدلاً من تشكيلة متناثرة.",
        },
      },
      {
        heading: { en: "Match format to channel", fr: "Adapter le format au canal de vente", ar: "مطابقة الصيغة مع قناة البيع" },
        body: {
          en: "Bulk formats suit spas and hammams that decant products themselves; retail-ready packaging suits boutiques and online stores; private label suits brands building their own identity. The right collection for a hotel spa chain is rarely the right collection for a boutique skincare brand, even if the underlying products are the same.",
          fr: "Les formats en vrac conviennent aux spas et hammams qui reconditionnent eux-mêmes les produits ; le conditionnement prêt-à-vendre convient aux boutiques et sites en ligne ; la marque privée convient aux marques construisant leur propre identité. La collection adaptée à une chaîne de spas hôteliers est rarement celle adaptée à une marque de soins en boutique, même si les produits sous-jacents sont identiques.",
          ar: "تناسب الصيغ بالجملة السبا والحمامات التي تُعيد تعبئة المنتجات بنفسها؛ وتناسب التعبئة الجاهزة للبيع المحلات والمتاجر الإلكترونية؛ وتناسب العلامة الخاصة العلامات التجارية التي تبني هويتها الخاصة. نادراً ما تكون المجموعة المناسبة لسلسلة سبا فندقية هي نفسها المناسبة لعلامة عناية بالبشرة في محل، حتى لو كانت المنتجات الأساسية نفسها.",
        },
      },
      {
        heading: { en: "Ask for documentation before you ask for price", fr: "Demander la documentation avant le prix", ar: "طلب التوثيق قبل السعر" },
        body: {
          en: "A quotation without supporting technical data sheets is incomplete. Before finalizing a collection, request the composition, origin and any available certification documents for each product so your own claims to customers stay accurate.",
          fr: "Un devis sans fiches techniques à l'appui est incomplet. Avant de finaliser une collection, demandez la composition, l'origine et les éventuels documents de certification disponibles pour chaque produit, afin que vos propres allégations auprès de vos clients restent exactes.",
          ar: "عرض السعر دون أوراق بيانات فنية داعمة يُعد ناقصاً. قبل إنهاء المجموعة، اطلبوا التركيبة والمنشأ وأي وثائق شهادات متاحة لكل منتج، حتى تبقى ادعاءاتكم الخاصة لعملائكم دقيقة.",
        },
      },
    ],
  },
  {
    slug: "blue-nila-powder-vs-stone",
    image: "/images/blog/blue-nila-powder-vs-stone.webp",
    imageAlt: { en: "Raw nila stones used to produce nila powder", fr: "Pierres de nila brutes utilisées pour produire la poudre de nila", ar: "أحجار النيلة الخام المستخدمة لإنتاج مسحوق النيلة" },
    date: "2026-11-17",
    title: {
      en: "Blue Nila Powder vs. Stone: Understanding the Two Formats",
      fr: "Poudre vs Pierre de Nila Bleu : Comprendre les Deux Formats",
      ar: "مسحوق النيلة الزرقاء مقابل الحجر: فهم الصيغتين",
    },
    excerpt: {
      en: "Nila is sold as both a fine powder and a compressed stone — here is what actually differs between the two.",
      fr: "Le Nila se vend aussi bien en poudre fine qu'en pierre compressée — voici ce qui différencie réellement les deux formats.",
      ar: "تُباع النيلة كمسحوق ناعم وكحجر مضغوط — إليكم ما يُميّز حقاً بين الصيغتين.",
    },
    relatedProducts: ["blue-nila", "aker-fassi-powder"],
    sections: [
      {
        heading: { en: "Two formats, one pigment family", fr: "Deux formats, une famille de pigment", ar: "صيغتان، عائلة صبغة واحدة" },
        body: {
          en: "Nila is traditionally sold either as a loose, fine powder or as a solid compressed stone. Both belong to the same traditional pigment family, but they are used differently: powder is measured and mixed, while the stone is rubbed directly on a dampened surface to release colour.",
          fr: "Le Nila se vend traditionnellement soit en poudre fine et libre, soit en pierre solide compressée. Les deux appartiennent à la même famille de pigment traditionnel, mais s'utilisent différemment : la poudre se dose et se mélange, tandis que la pierre se frotte directement sur une surface humidifiée pour libérer la couleur.",
          ar: "تُباع النيلة تقليدياً إما كمسحوق ناعم سائب أو كحجر صلب مضغوط. تنتمي كلتا الصيغتين إلى نفس عائلة الصبغة التقليدية، لكنهما تُستخدمان بشكل مختلف: يُقاس المسحوق ويُمزج، بينما يُفرك الحجر مباشرة على سطح مبلل لإطلاق اللون.",
        },
      },
      {
        heading: { en: "Why format matters for buyers", fr: "Pourquoi le format compte pour les acheteurs", ar: "لماذا تهم الصيغة للمشترين" },
        body: {
          en: "For finished private-label products, powder is generally easier to dose precisely and incorporate into a formulation. The stone format is often chosen where a traditional, artisanal presentation is part of the product story — for example in heritage-themed gift sets.",
          fr: "Pour les produits finis en marque privée, la poudre est généralement plus simple à doser précisément et à intégrer dans une formulation. Le format pierre est souvent choisi lorsque la présentation artisanale traditionnelle fait partie de l'histoire du produit — par exemple dans les coffrets cadeaux à thème patrimonial.",
          ar: "بالنسبة للمنتجات النهائية ذات العلامة الخاصة، يكون المسحوق عموماً أسهل في القياس الدقيق والدمج في التركيبة. غالباً ما يُختار صيغة الحجر عندما يكون العرض الحرفي التقليدي جزءاً من قصة المنتج — على سبيل المثال في مجموعات الهدايا ذات الطابع التراثي.",
        },
      },
      {
        heading: { en: "Composition is confirmed, not assumed", fr: "La composition est confirmée, non présumée", ar: "التركيبة مؤكدة، لا مفترضة" },
        body: {
          en: "We do not assume the powder and stone formats share an identical composition, and we do not publish skin-whitening claims for either. Each format is documented individually on request.",
          fr: "Nous ne présumons pas que les formats poudre et pierre partagent une composition identique, et nous ne publions aucune allégation de blanchiment de la peau pour l'un ou l'autre. Chaque format est documenté individuellement sur demande.",
          ar: "لا نفترض أن صيغتي المسحوق والحجر تتشاركان تركيبة متطابقة، ولا ننشر أي ادعاءات بتبييض البشرة لأي منهما. يُوثّق كل صيغة بشكل فردي عند الطلب.",
        },
      },
    ],
  },
  {
    slug: "choosing-hammam-collection-products",
    image: "/images/blog/choosing-hammam-collection-products.webp",
    imageAlt: { en: "Range of Moroccan clay masks, black soap and dropper serums", fr: "Gamme de masques à l'argile marocains, savon noir et sérums en flacon compte-gouttes", ar: "مجموعة من أقنعة الطين المغربية والصابون الأسود وأمصال القطارة" },
    date: "2026-11-24",
    title: {
      en: "How to Choose Complementary Products for a Moroccan Hammam Collection",
      fr: "Comment Choisir des Produits Complémentaires pour une Collection de Hammam Marocain",
      ar: "كيفية اختيار منتجات مكمّلة لمجموعة الحمام المغربي",
    },
    excerpt: {
      en: "The traditional hammam sequence suggests a natural order for building a retail or spa collection.",
      fr: "La séquence traditionnelle du hammam suggère un ordre naturel pour construire une collection destinée au commerce ou au spa.",
      ar: "يقترح تسلسل الحمام التقليدي ترتيباً طبيعياً لبناء مجموعة للبيع بالتجزئة أو السبا.",
    },
    relatedProducts: ["moroccan-black-soap", "moroccan-kessa-glove", "ghassoul-clay", "tabrima-powder"],
    sections: [
      {
        heading: { en: "Follow the ritual order", fr: "Suivre l'ordre du rituel", ar: "اتباع ترتيب الطقوس" },
        body: {
          en: "A hammam collection reads most clearly when it follows the actual order of use: black soap first to soften the skin, a Kessa glove for exfoliation, then a clay or herbal finishing step such as Ghassoul or Tabrima. Presenting products in this order — rather than alphabetically or by price — helps customers understand how to use the set.",
          fr: "Une collection de hammam se comprend mieux lorsqu'elle suit l'ordre réel d'utilisation : d'abord le savon noir pour assouplir la peau, puis un gant de Kessa pour exfolier, et enfin une étape finale à l'argile ou aux herbes comme le Ghassoul ou la Tabrima. Présenter les produits dans cet ordre — plutôt que par ordre alphabétique ou par prix — aide les clients à comprendre comment utiliser l'ensemble.",
          ar: "تُفهم مجموعة الحمام بوضوح أكبر عندما تتبع الترتيب الفعلي للاستخدام: الصابون الأسود أولاً لتليين البشرة، ثم قفاز الكيس للتقشير، ثم خطوة ختامية بالطين أو الأعشاب مثل الغاسول أو التبريمة. يساعد عرض المنتجات بهذا الترتيب — بدلاً من الترتيب الأبجدي أو حسب السعر — العملاء على فهم كيفية استخدام المجموعة.",
        },
      },
      {
        heading: { en: "Decide on a consistent format", fr: "Choisir un format cohérent", ar: "اختيار صيغة متسقة" },
        body: {
          en: "Mixing bulk-format soap with a retail-ready glove and a private-label jar of clay rarely looks intentional on a shelf. Where possible, keep the packaging format consistent across a collection, or clearly separate professional bulk ranges from consumer retail ranges.",
          fr: "Mélanger un savon en format vrac avec un gant prêt-à-vendre et un pot d'argile en marque privée paraît rarement intentionnel en rayon. Dans la mesure du possible, conservez un format de conditionnement cohérent au sein d'une collection, ou séparez clairement les gammes professionnelles en vrac des gammes grand public prêtes-à-vendre.",
          ar: "نادراً ما يبدو مزج صابون بصيغة الجملة مع قفاز جاهز للبيع وعبوة طين بعلامة خاصة مقصوداً على الرف. قدر الإمكان، حافظوا على اتساق صيغة التعبئة ضمن المجموعة، أو افصلوا بوضوح بين التشكيلات المهنية بالجملة وتشكيلات البيع بالتجزئة للمستهلك.",
        },
      },
    ],
  },
  {
    slug: "sidr-and-ghassoul-hair-care",
    image: "/images/blog/sidr-and-ghassoul-hair-care.webp",
    imageAlt: { en: "Hair serum, face wash and lotion bottles arranged together", fr: "Sérum capillaire, nettoyant visage et flacons de lotion réunis", ar: "سيروم الشعر وغسول الوجه وزجاجات اللوسيون مجتمعة" },
    date: "2026-12-01",
    title: {
      en: "Traditional Moroccan Hair-Care Powders: Sidr and Ghassoul",
      fr: "Poudres Capillaires Traditionnelles Marocaines : Sidr et Ghassoul",
      ar: "مساحيق العناية بالشعر المغربية التقليدية: السدر والغاسول",
    },
    excerpt: {
      en: "Two different botanical powders, often confused, each suited to a different step of a hair-care routine.",
      fr: "Deux poudres végétales différentes, souvent confondues, chacune adaptée à une étape distincte d'une routine capillaire.",
      ar: "مسحوقان نباتيان مختلفان، غالباً ما يُخلط بينهما، كل منهما مناسب لخطوة مختلفة في روتين العناية بالشعر.",
    },
    relatedProducts: ["sidr-powder", "ghassoul-clay"],
    sections: [
      {
        heading: { en: "Different origins, different roles", fr: "Origines différentes, rôles différents", ar: "أصول مختلفة، أدوار مختلفة" },
        body: {
          en: "Sidr powder is made from the ground leaves of Ziziphus lotus, a tree species, while Ghassoul is a mineral clay. Both are used as pre-wash hair treatments, but they are botanically and physically distinct products rather than interchangeable alternatives.",
          fr: "La poudre de Sidr est fabriquée à partir des feuilles broyées de Ziziphus lotus, une espèce d'arbre, tandis que le Ghassoul est une argile minérale. Les deux s'utilisent en soin capillaire avant lavage, mais ce sont des produits botaniquement et physiquement distincts, non interchangeables.",
          ar: "يُصنع مسحوق السدر من أوراق مطحونة لشجرة Ziziphus lotus، بينما الغاسول طين معدني. يُستخدم كلاهما كعلاج للشعر قبل الغسيل، لكنهما منتجان مختلفان نباتياً وفيزيائياً وليسا بديلين قابلين للتبادل.",
        },
      },
      {
        heading: { en: "Using them together", fr: "Les utiliser ensemble", ar: "استخدامهما معاً" },
        body: {
          en: "Some routines use Sidr as a pre-wash scalp treatment and Ghassoul as a gentler, soap-free cleansing step. Buyers assembling a hair-care collection can present the two as complementary steps rather than competing products.",
          fr: "Certaines routines utilisent le Sidr comme soin du cuir chevelu avant lavage et le Ghassoul comme étape de nettoyage plus douce et sans savon. Les acheteurs assemblant une collection capillaire peuvent présenter les deux comme des étapes complémentaires plutôt que des produits concurrents.",
          ar: "تستخدم بعض الروتينات السدر كعلاج لفروة الرأس قبل الغسيل والغاسول كخطوة تنظيف ألطف وخالية من الصابون. يمكن للمشترين الذين يُجمّعون مجموعة للعناية بالشعر تقديم الاثنين كخطوتين مكمّلتين بدلاً من منتجين متنافسين.",
        },
      },
    ],
  },
  {
    slug: "rose-water-hydrosol-or-formulated",
    image: "/images/blog/rose-water-hydrosol-or-formulated.webp",
    imageAlt: { en: "Bottle of rose water surrounded by dried rose buds", fr: "Flacon d'eau de rose entouré de boutons de rose séchés", ar: "زجاجة ماء الورد محاطة ببراعم الورد المجففة" },
    date: "2026-12-08",
    title: {
      en: "Moroccan Rose Water: Hydrosol or Formulated Floral Water?",
      fr: "Eau de Rose Marocaine : Hydrolat ou Eau Florale Formulée ?",
      ar: "ماء الورد المغربي: هيدروسول أم ماء زهري مركّب؟",
    },
    excerpt: {
      en: "Not all rose water sold commercially is a true steam-distilled hydrosol — here is why the distinction matters for buyers.",
      fr: "Toute l'eau de rose vendue commercialement n'est pas un véritable hydrolat distillé à la vapeur — voici pourquoi cette distinction compte pour les acheteurs.",
      ar: "ليس كل ماء ورد يُباع تجارياً هيدروسولاً حقيقياً مقطراً بالبخار — إليكم لماذا يهم هذا التمييز للمشترين.",
    },
    relatedProducts: ["rose-water"],
    sections: [
      {
        heading: { en: "Two ways to make 'rose water'", fr: "Deux façons de fabriquer une « eau de rose »", ar: "طريقتان لصنع 'ماء الورد'" },
        body: {
          en: "A true hydrosol is the aqueous by-product of steam-distilling rose petals, typically alongside rose essential oil. A formulated floral water, by contrast, may be water blended with rose fragrance or extract and sometimes a preservative. Both can be labelled 'rose water' in casual commerce, which makes the distinction easy to miss.",
          fr: "Un véritable hydrolat est le sous-produit aqueux de la distillation à la vapeur de pétales de rose, généralement en parallèle de l'huile essentielle de rose. Une eau florale formulée, en revanche, peut être de l'eau mélangée à un parfum ou extrait de rose, parfois avec un conservateur. Les deux peuvent être étiquetées « eau de rose » dans le commerce courant, ce qui rend la distinction facile à manquer.",
          ar: "الهيدروسول الحقيقي هو المنتج الثانوي المائي لتقطير بتلات الورد بالبخار، عادةً إلى جانب الزيت العطري للورد. أما الماء الزهري المركّب، فقد يكون ماءً ممزوجاً بعطر أو مستخلص الورد وأحياناً مادة حافظة. يمكن وضع ملصق 'ماء الورد' على كليهما في التجارة العادية، ما يجعل التمييز سهل الإغفال.",
        },
      },
      {
        heading: { en: "Why we confirm this per batch", fr: "Pourquoi nous confirmons ce point par lot", ar: "لماذا نؤكد هذا لكل دفعة" },
        body: {
          en: "Because the production method affects composition, shelf life and suitability for certain formulations, we state the actual method — hydrosol or formulated — on the technical data sheet for each batch rather than assuming one by default.",
          fr: "La méthode de production influant sur la composition, la durée de conservation et l'adéquation à certaines formulations, nous indiquons la méthode réelle — hydrolat ou formulation — sur la fiche technique de chaque lot plutôt que de présumer l'une d'elles par défaut.",
          ar: "نظراً لأن طريقة الإنتاج تؤثر على التركيبة ومدة الصلاحية وملاءمة بعض التركيبات، فإننا نذكر الطريقة الفعلية — هيدروسول أو مركّب — في ورقة البيانات الفنية لكل دفعة بدلاً من افتراض إحداهما كإعداد افتراضي.",
        },
      },
    ],
  },
  {
    slug: "building-heritage-gift-collection",
    image: "/images/blog/building-heritage-gift-collection.webp",
    imageAlt: { en: "Stacked jars of black soap, Ghassoul, Tabrima and Nila masks", fr: "Pots empilés de savon noir, Ghassoul, Tabrima et masques de Nila", ar: "برطمانات مكدسة من الصابون الأسود وأقنعة الغاسول والتبريمة والنيلة" },
    date: "2026-12-14",
    title: {
      en: "Building a Heritage-Inspired Moroccan Beauty Gift Collection",
      fr: "Créer un Coffret Cadeau Beauté Marocain Inspiré du Patrimoine",
      ar: "بناء مجموعة هدايا جمال مغربية مستوحاة من التراث",
    },
    excerpt: {
      en: "Practical considerations for assembling a gift-ready assortment of traditional Moroccan beauty products.",
      fr: "Considérations pratiques pour assembler un assortiment cadeau de produits beauté marocains traditionnels.",
      ar: "اعتبارات عملية لتجميع تشكيلة هدايا جاهزة من مستحضرات الجمال المغربية التقليدية.",
    },
    relatedProducts: ["moroccan-black-soap", "rose-water", "argan-oil", "moroccan-kessa-glove"],
    sections: [
      {
        heading: { en: "Pick a clear story", fr: "Choisir une histoire claire", ar: "اختيار قصة واضحة" },
        body: {
          en: "Gift sets sell better when they tell a clear, specific story — 'a Moroccan hammam evening at home' is more compelling and easier to merchandise than an unthemed assortment of best-sellers.",
          fr: "Les coffrets cadeaux se vendent mieux lorsqu'ils racontent une histoire claire et précise — « une soirée hammam marocaine à la maison » est plus parlant et plus facile à mettre en rayon qu'un assortiment sans thème de meilleures ventes.",
          ar: "تُباع مجموعات الهدايا بشكل أفضل عندما تحكي قصة واضحة ومحددة — 'أمسية حمام مغربي في المنزل' أكثر إقناعاً وأسهل في العرض من تشكيلة غير محددة الطابع من الأكثر مبيعاً.",
        },
      },
      {
        heading: { en: "Keep packaging and messaging accurate", fr: "Garder un conditionnement et un message exacts", ar: "الحفاظ على دقة التعبئة والرسالة" },
        body: {
          en: "Heritage positioning should rest on genuine product context rather than invented history. We can supply verified cultural background for each product so your packaging copy stays accurate rather than embellished.",
          fr: "Le positionnement patrimonial doit reposer sur un contexte produit authentique plutôt que sur une histoire inventée. Nous pouvons fournir un contexte culturel vérifié pour chaque produit afin que vos textes d'emballage restent exacts et non enjolivés.",
          ar: "يجب أن يستند التموضع التراثي إلى سياق حقيقي للمنتج وليس إلى تاريخ مُختلق. يمكننا تقديم خلفية ثقافية موثقة لكل منتج حتى يبقى نص تغليفكم دقيقاً وليس مُجمّلاً.",
        },
      },
    ],
  },
];
