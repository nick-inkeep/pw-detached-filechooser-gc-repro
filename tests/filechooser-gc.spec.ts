import { test, expect } from '@playwright/test';

for (const keepReference of [false, true]) {
  test(`keepReference=${keepReference}`, async ({ page }) => {
    await page.setContent('<button>Attach files</button>');
    await page.evaluate(keepReference => {
      document.querySelector('button')!.onclick = () => {
        (() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.addEventListener('change', () => console.log('change ' + input.files!.length));
          if (keepReference)
            (window as any).keep = input;
          input.click();
        })();
        let junk: number[][] = [];
        for (let i = 0; i < 400; i++) {
          junk.push(new Array(250_000).fill(i));
          if (junk.length > 8)
            junk = [];
        }
      };
    }, keepReference);
    const chooserPromise = page.waitForEvent('filechooser', { timeout: 5_000 });
    await page.click('button');
    const chooser = await chooserPromise;
    const change = page.waitForEvent('console', msg => msg.text().startsWith('change'));
    await chooser.setFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('a') });
    expect((await change).text()).toBe('change 1');
  });
}
