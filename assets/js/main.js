import { loadAllSections, scrollToInitialHash } from './modules/loader.js';
import { initNavbar } from './modules/navbar.js';
import { initHero } from './modules/hero.js';
import { initFeatures } from './modules/features.js';
import { initWorkflow } from './modules/workflow.js';
import { initReports } from './modules/reports.js';
import { initPricing } from './modules/pricing.js';
import { initFaqAndFooter } from './modules/faq.js';

async function bootstrap() {
  try {
    const loaded = await loadAllSections();
    if (!loaded) return;

    initNavbar();
    initHero();
    initFeatures();
    initWorkflow();
    initReports();
    initPricing();
    initFaqAndFooter();
    scrollToInitialHash();
  } catch (err) {
    console.error('[InventoryPlus] Gagal menginisialisasi halaman:', err);
  }
}

bootstrap();
