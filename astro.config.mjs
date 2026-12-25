import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import qoralamaHavolalar from './src/integratsiyalar/qoralama-havolalar.mjs';

// Bo'limlar ilovaning yon paneli tartibida. Yangi bo'lim papkasida birinchi sahifa
// paydo bo'lganda shu yerga qo'shiladi; sahifalar tartibi — frontmatter `sidebar.order`.
export default defineConfig({
  site: 'https://wiki.biznex.uz',
  integrations: [
    starlight({
      title: "Biznex qo'llanma",
      description: "Biznex tizimidan foydalanish bo'yicha qo'llanma",
      locales: { root: { label: "O'zbekcha", lang: 'uz' } },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/inter', './src/styles/custom.css'],
      components: {
        Sidebar: './src/components/sayt/YonPanel.astro',
        SiteTitle: './src/components/sayt/SaytNomi.astro',
        SocialIcons: './src/components/sayt/TepaHavolalar.astro',
        ThemeSelect: './src/components/sayt/Mavzu.astro',
        PageTitle: './src/components/sayt/SahifaNomi.astro',
        Pagination: './src/components/sayt/OldingiKeyingi.astro',
        MarkdownContent: './src/components/sayt/Matn.astro',
      },
      credits: false,
      sidebar: [
        { label: 'Bosh sahifa', link: '/' },
        // Bo'limsiz, tepada alohida havola bo'lib turadi (YonPanel.astro).
        { label: 'Boshlash', items: [{ autogenerate: { directory: 'boshlash' } }] },
        { label: 'Yechimlar', items: [{ autogenerate: { directory: 'yechimlar' } }] },
        { label: 'Kundalik ish', items: [{ autogenerate: { directory: 'kundalik' } }] },
        { label: 'Boshqaruv', items: [{ autogenerate: { directory: 'boshqaruv' } }] },
        { label: 'Kassa', items: [{ autogenerate: { directory: 'kassa' } }] },
        // Yon paneldagi sarlavha: ichida faqat bo'limlar bo'lgan guruh (YonPanel.astro).
        {
          label: 'Tovarlar va omborlar',
          items: [
            { label: "Ma'lumotnomalar", items: [{ autogenerate: { directory: 'malumotnomalar' } }] },
            { label: 'Ichki narxlar', items: [{ autogenerate: { directory: 'narxlar' } }] },
            { label: 'Omborlar', items: [{ autogenerate: { directory: 'omborlar' } }] },
            { label: 'Ombor hujjatlari', items: [{ autogenerate: { directory: 'hujjatlar' } }] },
            { label: 'Ombor hisobotlari', items: [{ autogenerate: { directory: 'hisobotlar' } }] },
          ],
        },
        { label: 'Yangiliklar', items: [{ autogenerate: { directory: 'yangiliklar' } }] },
      ],
    }),
    qoralamaHavolalar(),
  ],
});
