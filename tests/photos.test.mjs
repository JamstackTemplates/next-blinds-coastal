import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('each main-page hero and light test ships both theme photos', () => {
  for (const scene of ['home', 'compare', 'fabrics', 'measure', 'contact', 'light-test']) {
    const [light, dark] = ['light', 'dark'].map(theme => {
      const name = `${scene}-${theme}.webp`;
      const file = readFileSync(new URL(`../public/images/${name}`, import.meta.url));
      assert.equal(file.toString('ascii', 0, 4), 'RIFF', `${name} must be a WebP image`);
      assert.equal(file.toString('ascii', 8, 12), 'WEBP', `${name} must be a WebP image`);
      return file;
    });
    assert.ok(!light.equals(dark), `${scene} needs a distinct dark version`);
  }
});
