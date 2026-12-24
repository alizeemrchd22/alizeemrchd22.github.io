// Garde-fous responsive : ces tests reproduisent les bugs réellement trouvés
// sur mobile, pour qu'ils ne reviennent pas sans qu'on s'en aperçoive.
import { test, expect } from "@playwright/test";

const PAGES = [
  "/",
  "/about",
  "/portfolio",
  "/competencies",
  "/about-me",
  "/projects/data-warehouse",
  "/projects/rvn",
  "/projects/handover",
];

// Taille tactile minimale recommandée (WCAG 2.5.8 / Apple HIG).
const CIBLE_MIN = 40;

for (const chemin of PAGES) {
  test(`${chemin} ne déborde pas horizontalement`, async ({ page }) => {
    await page.goto(chemin);
    await page.waitForLoadState("networkidle");
    const { scroll, fenetre } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      fenetre: window.innerWidth,
    }));
    expect(scroll, `${chemin} déborde de ${scroll - fenetre}px`).toBeLessThanOrEqual(fenetre + 1);
  });

  test(`${chemin} a des cibles tactiles atteignables`, async ({ page }) => {
    await page.goto(chemin);
    await page.waitForLoadState("networkidle");
    const petites = await page.evaluate((min) => {
      const out = [];
      document.querySelectorAll("a, button, summary").forEach((el) => {
        if (el.closest(".skip-link") || el.classList.contains("skip-link")) return;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (r.height < min || r.width < min) {
          out.push(`${(el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30)} (${Math.round(r.width)}x${Math.round(r.height)})`);
        }
      });
      return [...new Set(out)];
    }, CIBLE_MIN);
    expect(petites, `cibles trop petites sur ${chemin}`).toEqual([]);
  });
}

test("les schémas du data warehouse restent lisibles sur mobile", async ({ page }) => {
  await page.goto("/projects/data-warehouse");
  await page.waitForLoadState("networkidle");
  // Réduits à la largeur de l'écran ils sont illisibles : ils doivent rester
  // à taille lisible dans un conteneur qui défile.
  const figures = await page.evaluate(() =>
    [...document.querySelectorAll(".dwh-fig__scroll")].map((f) => ({
      largeurImage: Math.round(f.querySelector("img").getBoundingClientRect().width),
      defilable: f.scrollWidth > f.clientWidth + 4,
    }))
  );
  expect(figures.length).toBeGreaterThan(0);
  for (const f of figures) {
    expect(f.largeurImage).toBeGreaterThan(400);
    expect(f.defilable).toBe(true);
  }
});

test("la pop-up projet se comporte correctement sur mobile", async ({ page }) => {
  await page.goto("/portfolio");
  await page.waitForLoadState("networkidle");

  await page.locator("[data-open]").first().click();
  const modale = page.locator(".pmodal[open]");
  await expect(modale).toBeVisible();

  // Le bouton de fermeture est en position absolue : il ne doit pas
  // recouvrir le badge de catégorie.
  const chevauche = await page.evaluate(() => {
    const d = document.querySelector(".pmodal[open]");
    const chip = d.querySelector(".dchip--yellow").getBoundingClientRect();
    const close = d.querySelector(".pmodal__close").getBoundingClientRect();
    return chip.right > close.left && chip.top < close.bottom;
  });
  expect(chevauche, "le bouton de fermeture recouvre le badge").toBe(false);

  // La page ne doit pas défiler derrière la pop-up, et doit redéfiler après.
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");
  await page.locator(".pmodal[open] [data-close]").click();
  await expect(modale).toBeHidden();
  // dialog.close() met l'événement "close" en file d'attente : il ne s'exécute
  // pas avant que la modale disparaisse du DOM, d'où le poll plutôt qu'un
  // contrôle immédiat.
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).overflow))
    .not.toBe("hidden");
});
