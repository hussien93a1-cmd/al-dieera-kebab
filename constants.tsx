
import { MenuItem } from './types';

export const ADMIN_PASSWORD = "HA-1993";

export const INITIAL_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "كباب لحم",
    category: "مشويات",
    description: "كباب لحم عراقي طازج مشوي على الفحم مع الخضروات والمقبلات",
    image: "https://picsum.photos/seed/kebab/800/600",
    options: [
      { id: "o1", name: "نفر كامل", sellingPrice: 12000, costPrice: 7000 },
      { id: "o2", name: "نص نفر", sellingPrice: 7000, costPrice: 4000 }
    ]
  },
  {
    id: "2",
    name: "تكه لحم",
    category: "مشويات",
    description: "قطع لحم الغنم المتبلة بعناية والمشوية ببطء",
    image: "https://picsum.photos/seed/tikka/800/600",
    options: [
      { id: "o3", name: "نفر كامل", sellingPrice: 15000, costPrice: 9000 }
    ]
  },
  {
    id: "3",
    name: "معلاك",
    category: "مشويات",
    description: "معلاك غنم طازج يومياً مشوي على الطريقة التقليدية",
    image: "https://picsum.photos/seed/liver/800/600",
    options: [
      { id: "o4", name: "نفر كامل", sellingPrice: 10000, costPrice: 5000 }
    ]
  },
  {
    id: "4",
    name: "تكه دجاج",
    category: "مشويات",
    description: "صدور دجاج متبلة بالليمون والزعفران ومشوية",
    image: "https://picsum.photos/seed/ctikka/800/600",
    options: [
      { id: "o5", name: "نفر كامل", sellingPrice: 10000, costPrice: 5000 }
    ]
  },
  {
    id: "5",
    name: "كباب دجاج",
    category: "مشويات",
    description: "كباب دجاج مفروم مع أعشاب عطرية مشوي على الفحم",
    image: "https://picsum.photos/seed/ckebab/800/600",
    options: [
      { id: "o6", name: "نفر كامل", sellingPrice: 9000, costPrice: 4500 }
    ]
  },
  {
    id: "6",
    name: "مشروبات بارده",
    category: "مشروبات",
    description: "تشكيلة متنوعة من المشروبات الغازية والعصائر الباردة",
    image: "https://picsum.photos/seed/drinks/800/600",
    options: [
      { id: "o7", name: "بيبسي", sellingPrice: 1000, costPrice: 500 },
      { id: "o8", name: "سفن أب", sellingPrice: 1000, costPrice: 500 },
      { id: "o9", name: "ماء معدني", sellingPrice: 500, costPrice: 200 }
    ]
  }
];
