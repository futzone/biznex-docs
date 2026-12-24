import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Qoralama sahifalar yig'ilgan saytga chiqmaydi, lekin tasdiqlangan sahifalar matnida ularga
// havola bo'ladi. Bunday havola 404 bermasligi uchun yig'ishda oddiy matnga aylantiriladi;
// sahifa tasdiqlangach keyingi yig'ishda o'zi havola bo'lib qoladi.
export default function qoralamaHavolalar() {
  return {
    name: 'qoralama-havolalar',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const ildiz = fileURLToPath(dir);
        let soni = 0;
        for (const fayl of await readdir(ildiz, { recursive: true })) {
          if (!fayl.endsWith('index.html')) continue;
          const yol = join(ildiz, fayl);
          const sahifa = new URL(fayl.replaceAll('\\', '/').replace(/index\.html$/, ''), 'http://x/');
          const html = await readFile(yol, 'utf8');
          const yangi = html.replace(/<a href="(\.\.?\/[^"]*)">([\s\S]*?)<\/a>/g, (butun, href, matn) => {
            const nishon = decodeURIComponent(new URL(href, sahifa).pathname);
            if (existsSync(join(ildiz, nishon))) return butun;
            soni += 1;
            return matn;
          });
          if (yangi !== html) await writeFile(yol, yangi);
        }
        logger.info(`qoralamaga olib boradigan ${soni} ta havola matnga aylantirildi`);
      },
    },
  };
}
