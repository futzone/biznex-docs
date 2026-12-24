# biznex-docs

Biznex foydalanuvchi qo'llanmasi (Astro Starlight). `biznex-cloud` dan alohida turadi.

    npm install
    npm run dev                      # http://localhost:4321, qoralamalar ko'rinadi
    npm run build && npm run preview # tayyor sayt, qidiruv ishlaydi

## Tartib

1. Yangi sahifa `shablon/sahifa.mdx` dan, `draft: true` bilan ochiladi.
2. Matn ekran va `biznex-cloud` ning `origin/dev` kodi bilan solishtiriladi.
3. Tasdiqlangach `draft: true` o'chiriladi va `HOLAT.md` yangilanadi. Qoralama tayyor saytga chiqmaydi.
4. Skrinshotlar faqat sinov mijozidan olinadi, `src/assets/` ga qo'yiladi.

## Yozish qoidalari

- Ekrandagi har notanish atama (masalan, «Бухгалтерская категория») birinchi uchragan joyida oddiy tilda, misol bilan izohlanadi.
- Karta maydonlari izohi bitta joyda: `src/components/KartaAtamalari.mdx`.
- «Bog'liq bo'limlar» oddiy matnli havola (`BogliqBolimlar.astro`), tugma emas.
- Test akkauntdagi yozuvlarga oddiy nom beriladi («Shakar»), «TEST» qo'shilmaydi.

## Dizayn

- Ranglar `src/styles/custom.css` boshida, Biznex palitrasidan (`biznex-cloud/apps/_shared-ui/index.css`). Boshqa joyda rang yozilmaydi.
- Logotip `src/assets/brend/`, favicon `public/favicon.svg` — `apps/back-office/public` nusxasi.
- Yangi sahifa ochilganda ikoni `src/ikonlar.ts` ga qo'shiladi: ilovadagi yon panel ikoni bilan bir xil bo'lsin.
- Yon panel, sarlavha, «oldingi/keyingi» va mavzu tugmasi: `src/components/sayt/`.

## Yangiliklar

- `yangiliklar/biznex.mdx` — dasturning o'zi. Manba `biznex-cloud/changelog/`, oddiy tilda qayta yoziladi. Prod tegi chiqmaguncha `holat="sinov"`.
- `yangiliklar/qollanma.mdx` — faqat shu qo'llanma. Har ish tugaganda yoziladi.

