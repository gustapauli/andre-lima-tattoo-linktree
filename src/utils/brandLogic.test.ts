import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BRAND_PROFILE,
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_CHANNELS,
  CURATED_HIGHLIGHTS,
  REELS_SHOWCASE,
  STUDIO_MODALS,
  STUDIO_FAQS,
  REAL_GOOGLE_REVIEWS,
  LOOKBOOK_FILTERS,
  buildWhatsAppUrl,
  buildContextWhatsAppUrl,
  filterHighlights,
  mapHighlightToQuoteStyle,
  buildCustomQuotePrompt,
  buildCustomQuoteWhatsAppUrl,
  getStudioOpenStatus,
} from './brandLogic.ts';

describe('André Lima Tattoo Linktree Domain Logic', () => {
  it('contains verified official brand profile, Centro Bertioga address and WhatsApp channel', () => {
    assert.equal(BRAND_PROFILE.brandName, 'André Lima Tattoo');
    assert.equal(BRAND_PROFILE.instagramHandle, '@andre_lima_tattoo');
    assert.equal(BRAND_PROFILE.addressShort, 'R. Luiz Pereira de Campos, 281 A · Centro');
    assert.equal(BRAND_PROFILE.rating, '4,9');
    assert.equal(BRAND_PROFILE.reviewsCount, 72);

    assert.equal(WHATSAPP_CHANNELS.length, 1);
    assert.equal(WHATSAPP_CHANNELS[0].displayPhone, '(13) 99755-3946');
    assert.equal(WHATSAPP_CHANNELS[0].phoneRaw, '5513997553946');
    assert.equal(WHATSAPP_CHANNELS[0].waDirectUrl, 'https://wa.me/5513997553946');
    assert.equal(WHATSAPP_CHANNELS[0].waBioShortUrl, 'https://wa.me/message/DLNMNABAHNR3F1');
  });

  it('routes every portfolio work and quote strictly to official WhatsApp 5513997553946', () => {
    assert.equal(CURATED_HIGHLIGHTS.length, 55);
    const uniqueImgs = new Set(CURATED_HIGHLIGHTS.map((h) => h.imageSrc));
    assert.equal(uniqueImgs.size, CURATED_HIGHLIGHTS.length);
    assert.equal(filterHighlights('todos')[0].id, 'cristo-olho-azul-mao');
    assert.equal(filterHighlights('todos').length, 55);

    for (const item of CURATED_HIGHLIGHTS) {
      const url = buildContextWhatsAppUrl(item);
      assert.ok(
        url.startsWith('https://wa.me/5513997553946?text='),
        `Highlight ${item.id} must route strictly to 5513997553946`
      );
    }

    assert.equal(
      buildWhatsAppUrl(),
      `https://wa.me/5513997553946?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`
    );
    assert.ok(decodeURIComponent(buildWhatsAppUrl()).includes('Vim pelo seu link'));
    assert.equal(buildWhatsAppUrl('Orçamento'), 'https://wa.me/5513997553946?text=Or%C3%A7amento');
  });

  it('provides at least 3 verified works in every portfolio filter tab for 3D arc continuity', () => {
    assert.equal(LOOKBOOK_FILTERS.length, 6);
    for (const tab of LOOKBOOK_FILTERS) {
      const items = filterHighlights(tab.key);
      assert.ok(
        items.length >= 3,
        `Filter tab "${tab.key}" must have at least 3 works (got ${items.length})`
      );
    }

    const colorItem = CURATED_HIGHLIGHTS.find((h) => h.id === 'oriental-foo-dog-colorido');
    const femItem = CURATED_HIGHLIGHTS.find((h) => h.id === 'floral-fineline-costela');
    const relItem = CURATED_HIGHLIGHTS.find((h) => h.id === 'nossa-senhora-aparecida');
    const realItem = CURATED_HIGHLIGHTS.find((h) => h.id === 'onca-realismo-ombro');
    assert.ok(colorItem && femItem && relItem && realItem);

    assert.equal(mapHighlightToQuoteStyle(colorItem), 'Colorido');
    assert.equal(mapHighlightToQuoteStyle(femItem), 'Feminina / Floral / Fineline');
    assert.equal(mapHighlightToQuoteStyle(relItem), 'Religiosa');
    assert.equal(mapHighlightToQuoteStyle(realItem), 'Realismo Preto & Cinza');
  });

  it('maps all 6 transcoded H.264 Reels, 4 studio guides (with real cover-up pair), 5 FAQs and 7 Google reviews', () => {
    assert.equal(REELS_SHOWCASE.length, 6);
    assert.equal(REELS_SHOWCASE.filter((r) => r.isEvergreen).length, 3);
    assert.deepEqual(
      STUDIO_MODALS.map((m) => m.id),
      ['realismo', 'coberturas', 'femininas-colorido', 'studio']
    );
    const covModal = STUDIO_MODALS.find((m) => m.id === 'coberturas');
    assert.ok(covModal?.beforeAfterPair);
    assert.equal(STUDIO_FAQS.length, 5);
    assert.equal(REAL_GOOGLE_REVIEWS.length, 7);
  });

  it('builds structured WhatsApp quote prompts for new tattoo, cover-up and sleeve closing', () => {
    const coverPrompt = buildCustomQuotePrompt({
      service: 'cobertura',
      styleLabel: 'Realismo Preto & Cinza',
      bodyRegion: 'Perna / Panturrilha',
      sizeLabel: 'Grande (16 a 25 cm)',
      hasReferencePhoto: true,
      customNotes: 'Quero cobrir uma tattoo antiga na canela',
    });
    assert.ok(coverPrompt.includes('Cobertura (Cover-up)'));
    assert.ok(coverPrompt.includes('luz natural'));
    assert.ok(coverPrompt.includes('canela'));

    const url = buildCustomQuoteWhatsAppUrl({
      service: 'tattoo',
      styleLabel: 'Colorido',
      bodyRegion: 'Antebraço',
      sizeLabel: 'Média (8 a 15 cm)',
      hasReferencePhoto: true,
    });
    assert.ok(url.startsWith('https://wa.me/5513997553946?text='));
  });

  it('calculates studio open status strictly in America/Sao_Paulo (Mon-Fri 09-20, Sat 09-17, Sun closed)', () => {
    // Monday 08:59 SP -> 11:59 UTC (Closed, opens today 9h)
    const monBefore = getStudioOpenStatus(new Date('2026-11-09T11:59:00Z'));
    assert.equal(monBefore.isOpen, false);
    assert.equal(monBefore.statusLabel, 'Fechado agora · Abre hoje 9h');

    // Monday 09:00 SP -> 12:00 UTC (Open until 20h)
    const monOpen = getStudioOpenStatus(new Date('2026-11-09T12:00:00Z'));
    assert.equal(monOpen.isOpen, true);
    assert.equal(monOpen.statusLabel, 'Aberto agora · até 20h');

    // Monday 20:00 SP -> 23:00 UTC (Closed, opens tomorrow 9h)
    const monClose = getStudioOpenStatus(new Date('2026-11-09T23:00:00Z'));
    assert.equal(monClose.isOpen, false);
    assert.equal(monClose.statusLabel, 'Fechado agora · Abre amanhã 9h');

    // Friday 20:00 SP -> 23:00 UTC (Closed, opens Sat 9h)
    const friClose = getStudioOpenStatus(new Date('2026-11-13T23:00:00Z'));
    assert.equal(friClose.isOpen, false);
    assert.equal(friClose.statusLabel, 'Fechado agora · Abre Sáb 9h');

    // Saturday 16:59 SP -> 19:59 UTC (Open until 17h)
    const satOpen = getStudioOpenStatus(new Date('2026-11-14T19:59:00Z'));
    assert.equal(satOpen.isOpen, true);
    assert.equal(satOpen.statusLabel, 'Aberto agora · até 17h');

    // Saturday 17:00 SP -> 20:00 UTC (Closed, opens Mon 9h)
    const satClose = getStudioOpenStatus(new Date('2026-11-14T20:00:00Z'));
    assert.equal(satClose.isOpen, false);
    assert.equal(satClose.statusLabel, 'Fechado agora · Abre Seg 9h');

    // Sunday 12:00 SP -> 15:00 UTC (Closed all day)
    const sunClosed = getStudioOpenStatus(new Date('2026-11-15T15:00:00Z'));
    assert.equal(sunClosed.isOpen, false);
    assert.equal(sunClosed.dayOfWeek, 0);
    assert.equal(sunClosed.statusLabel, 'Fechado agora · Abre Seg 9h');
  });

  it('verifies every referenced local image and video file exists in public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const pathsToCheck: string[] = [
      BRAND_PROFILE.heroPortraitUrl,
      BRAND_PROFILE.profileAvatarUrl,
      BRAND_PROFILE.awardPhotoUrl,
      BRAND_PROFILE.sessionPhotoUrl,
      BRAND_PROFILE.stencilProcessUrl,
      BRAND_PROFILE.coverupBeforeUrl,
      BRAND_PROFILE.coverupAfterUrl,
      ...CURATED_HIGHLIGHTS.map((h) => h.imageSrc),
      ...REELS_SHOWCASE.flatMap((r) => [r.thumbnailSrc, r.videoSrc]),
      ...REAL_GOOGLE_REVIEWS.map((rev) => rev.avatarSrc).filter((s): s is string => Boolean(s)),
      ...STUDIO_MODALS.flatMap((m) => m.galleryImages.map((g) => g.src)),
    ];

    for (const relWebPath of pathsToCheck) {
      const diskPath = path.join(publicDir, relWebPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `Missing local asset on disk: ${diskPath}`);
      assert.ok(fs.statSync(diskPath).size > 500, `Asset too small/corrupt: ${diskPath}`);
    }
  });

  it('strictly forbids tel: links, invented R$ prices, foreign brand leaks, and leaked phones', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    const filesToScan: [string, string][] = [];
    const htmlPath = path.resolve(process.cwd(), 'index.html');
    if (fs.existsSync(htmlPath)) {
      filesToScan.push(['index.html', fs.readFileSync(htmlPath, 'utf-8')]);
    }
    for (const sub of ['App.tsx', 'index.css', 'utils/brandLogic.ts']) {
      const p = path.join(srcRoot, sub);
      if (fs.existsSync(p)) {
        filesToScan.push([sub, fs.readFileSync(p, 'utf-8')]);
      }
    }
    const compDir = path.join(srcRoot, 'components');
    if (fs.existsSync(compDir)) {
      for (const f of fs.readdirSync(compDir).filter((n) => n.endsWith('.tsx'))) {
        filesToScan.push([f, fs.readFileSync(path.join(compDir, f), 'utf-8')]);
      }
    }

    const forbiddenForeignTerms = [
      `pauli${'fest'}`,
      `moda${'fantasy'}`,
      'indio tattoo',
      '99754-0529',
      '5513997540529',
      'bia piercing',
      'escola 013',
      'tanaka',
      'bella casa',
      'neto bombas',
    ];

    for (const [label, content] of filesToScan) {
      assert.equal(
        content.toLowerCase().includes('tel:'),
        false,
        `Forbidden tel: link detected in ${label}`
      );
      assert.equal(
        /\bR\$\s*\d/.test(content),
        false,
        `Forbidden fixed R$ price detected in ${label}`
      );
      for (const term of forbiddenForeignTerms) {
        assert.equal(
          content.toLowerCase().includes(term),
          false,
          `Foreign brand leak "${term}" detected in ${label}`
        );
      }
    }
  });
});
