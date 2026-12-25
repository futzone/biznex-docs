// Har sahifaning ikoni ilovadagi yon panel bilan bir xil (biznex-cloud:
// apps/back-office/src/i18n/navigation.ts). Yangi sahifa ochilganda shu yerga qo'shiladi.
import {
  AlertTriangle, ArrowRightLeft, BadgeCheck, Banknote, Bot, ChartColumn, Printer, Server, Settings2, MonitorSmartphone, KeyRound, ShoppingCart, CreditCard, LockKeyhole, Settings, Plug, BookMarked, BookOpen, Boxes, Building2, Calculator, Calendar, ChefHat,
  ClipboardCheck, ClipboardList, DollarSign, ExternalLink, Factory, FileBarChart, FileText, Flame, History, House,
  Layers, LayoutDashboard, LayoutGrid, List, Package, Percent, Receipt, Recycle, Redo2, Rocket, Ruler, Scale, ScanLine, Shapes, ShoppingBag,
  SlidersHorizontal, Smartphone, Sparkles, Split, Store, Tag, Tags, Trash2, TrendingUp, Truck, Undo2, UserCircle, Users, Briefcase, UtensilsCrossed,
  Warehouse,
  Lightbulb, WifiOff, Coffee, Croissant, Sandwich, Hotel, Network, Compass,
} from '@lucide/astro';

type Ikon = typeof Package;

/** Bo'lim papkasi → nomi va ikoni. */
export const BOLIMLAR: Record<string, { nomi: string; ikon: Ikon }> = {
  boshlash: { nomi: 'Boshlash', ikon: Rocket },
  yechimlar: { nomi: 'Yechimlar', ikon: Lightbulb },
  kundalik: { nomi: 'Kundalik ish', ikon: Store },
  boshqaruv: { nomi: 'Boshqaruv', ikon: Briefcase },
  kassa: { nomi: 'Kassa', ikon: Calculator },
  malumotnomalar: { nomi: "Ma'lumotnomalar", ikon: BookMarked },
  narxlar: { nomi: 'Ichki narxlar', ikon: DollarSign },
  omborlar: { nomi: 'Omborlar', ikon: Building2 },
  hujjatlar: { nomi: 'Ombor hujjatlari', ikon: ClipboardList },
  hisobotlar: { nomi: 'Ombor hisobotlari', ikon: FileBarChart },
  yangiliklar: { nomi: 'Yangiliklar', ikon: Sparkles },
};

const SAHIFALAR: Record<string, Ikon> = {
  '': House,
  'boshlash/ishni-boshlash': Rocket,
  'boshlash/menyu-turi': Layers,
  'yechimlar/tanlash': Compass,
  'yechimlar/kichik-restoran': Coffee,
  'yechimlar/bistro': Croissant,
  'yechimlar/fastfood': Sandwich,
  'yechimlar/katta-restoran': Hotel,
  'yechimlar/tarmoq': Network,
  'kassa/ulash': MonitorSmartphone,
  'kassa/smena-ochish': KeyRound,
  'kassa/buyurtma': ShoppingCart,
  'kassa/tolov': CreditCard,
  'kassa/qaytarish': Undo2,
  'kassa/smena-yopish': LockKeyhole,
  'kassa/printerlar': Printer,
  'kassa/kds': ChefHat,
  'kassa/muammolar': WifiOff,
  'kassa/server': Server,
  'kassa/sozlamalar': Settings2,
  'kundalik/dashboard': LayoutDashboard,
  'hisobotlar/sozlanadigan-hisobotlar': SlidersHorizontal,
  'hisobotlar/tovarning-taomlarga-kirishi': Calculator,
  'hisobotlar/sertifikatlar': BadgeCheck,
  'hisobotlar/yetkazib-beruvchi-narxlari': Tag,
  'hisobotlar/sotuv-hisoboti': TrendingUp,
  'hisobotlar/tovar-hisoboti': FileBarChart,
  'hisobotlar/aylanma-saldo': FileBarChart,
  'kundalik/buyurtmalar': ShoppingBag,
  'kundalik/oshxona': ChefHat,
  'kundalik/stollar': LayoutGrid,
  'kundalik/bronlar': Calendar,
  'kundalik/mijozlar': UserCircle,
  'kundalik/menyu-sodda': UtensilsCrossed,
  'kundalik/ombor-sodda': Package,
  'boshqaruv/xodimlar': Users,
  'boshqaruv/moliya': DollarSign,
  'boshqaruv/oylik': Banknote,
  'boshqaruv/hisobotlar': ChartColumn,
  'boshqaruv/integratsiyalar': Plug,
  'boshqaruv/telegram-bot': Bot,
  'boshqaruv/sozlamalar': Settings,
  malumotnomalar: BookOpen,
  'malumotnomalar/tovarlar': Package,
  'malumotnomalar/taomlar': UtensilsCrossed,
  'malumotnomalar/yarim-tayyor-mahsulotlar': ChefHat,
  'malumotnomalar/modifikatorlar': Layers,
  'malumotnomalar/nomenklatura': List,
  'malumotnomalar/tashqi-tovarlar': ExternalLink,
  'malumotnomalar/tnved-kodlari': ScanLine,
  'malumotnomalar/allergen-guruhlari': AlertTriangle,
  'malumotnomalar/ishlab-chiqaruvchilar': Factory,
  'malumotnomalar/olchov-birliklari': Scale,
  'malumotnomalar/taom-va-tovar-toifalari': Tags,
  'malumotnomalar/buxgalteriya-kategoriyalari': BookMarked,
  'malumotnomalar/soliq-kategoriyalari': Percent,
  'malumotnomalar/olcham-shkalalari': Ruler,
  'malumotnomalar/issiqlik-yoqotishlari': Flame,
  'malumotnomalar/modifikator-sxemalari': Layers,
  'malumotnomalar/foydalanuvchi-xossalari': SlidersHorizontal,
  'malumotnomalar/konsepsiyalar': Shapes,
  'narxlar/ichki-narxlar-royxati': Tag,
  'omborlar/omborlar': Warehouse,
  'omborlar/yetkazib-beruvchilar': Truck,
  'omborlar/otdeleniyelar': Building2,
  'omborlar/hisob-sozlamalari': SlidersHorizontal,
  'hujjatlar/nakladnoylar': FileText,
  'hujjatlar/yetkazib-beruvchiga-qaytarish': Undo2,
  'hujjatlar/xaridordan-qaytarish': Redo2,
  'hujjatlar/inventarizatsiyalar': ClipboardCheck,
  'hujjatlar/mobil-inventarizatsiya': Smartphone,
  'hujjatlar/hisobdan-chiqarish-aktlari': Trash2,
  'hujjatlar/ichki-kochirish': ArrowRightLeft,
  'hujjatlar/tayyorlash-aktlari': ClipboardList,
  'hujjatlar/qayta-ishlash-aktlari': Recycle,
  'hujjatlar/ajratish-aktlari': Split,
  'hujjatlar/sotuv-aktlari': Receipt,
  'hisobotlar/ombor-qoldiqlari': Boxes,
  'hisobotlar/aylanma-qaydnoma': FileBarChart,
  'hisobotlar/tovar-harakati': ArrowRightLeft,
  'hisobotlar/davr-boyicha-sotuv': TrendingUp,
  'hisobotlar/tovar-hisoboti': FileBarChart,
  'hisobotlar/sertifikatlar': BadgeCheck,
  'hisobotlar/tovarning-taomlarga-kirishi': Calculator,
  'hisobotlar/yetkazib-beruvchi-narxlari': Tag,
  'hisobotlar/sozlanadigan-hisobotlar': SlidersHorizontal,
  'yangiliklar/biznex': Sparkles,
  'yangiliklar/qollanma': History,
};

const asos = import.meta.env.BASE_URL.replace(/\/$/, '');

/** `/malumotnomalar/tovarlar/` yoki `malumotnomalar/tovarlar` → `malumotnomalar/tovarlar`. */
export const slug = (yol: string) =>
  yol.replace(/[?#].*$/, '').slice(yol.startsWith(asos) ? asos.length : 0).replace(/^\/|\/$/g, '');

export const sahifaIkoni = (yol: string): Ikon => SAHIFALAR[slug(yol)] ?? FileText;

/** «Tovarlar (Товары)» → o'zbekcha nom va ekrandagi ruscha nom. */
export function nomlar(matn: string): { uz: string; ru?: string } {
  const m = matn.match(/^(.*?)\s*\(([^()]*[А-Яа-яЁё][^()]*)\)$/);
  return m ? { uz: m[1], ru: m[2] } : { uz: matn };
}
