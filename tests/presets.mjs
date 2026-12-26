import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const file of ['build/three.min.js', 'examples/js/controls/OrbitControls.js']) {
        await page.route('**/' + file.split('/').pop(), route => route.fulfill({
            path: resolve('node_modules/three', file), contentType: 'text/javascript'
        }));
    }
    await page.goto(pathToFileURL(resolve('index.html')).href);
    assert.ok(await page.evaluate(() => !!scene));
    await page.selectOption('#model', 'UR5e');
    await page.click('#confirm [value=cancel]');
    assert.equal(await page.inputValue('#model'), 'SCARA');
    for (const name of ['UR3e','UR5e','UR10e','UR16e','UR20','UR30','SCARA']) {
        await page.selectOption('#model', name);
        await page.click('#accept');
        await page.waitForFunction(value => selectedPreset === value, name);
        const info = await page.evaluate(() => {
            const start = origin(transforms.at(-1)).toArray();
            ik.iteration = 0;
            ik.running = true;
            for (let n = 0; ik.running && n <= ik.maxIterations; n++) solveIKStep();
            const error = origin(transforms.at(-1)).distanceTo(new THREE.Vector3(...ik.target));
            resetRobot();
            return { start, error, count: dhParams.length };
        });
        assert.equal(info.count, name === 'SCARA' ? 4 : 6);
        assert.ok(info.error <= 0.005, name + ' IK failed');
        if (name === 'UR5e') {
            const expected = [0.58040345, -0.12356630, 0.33927818];
            info.start.forEach((value,i) => assert.ok(Math.abs(value - expected[i]) < 1e-7));
        }
        console.log(name, info.error, 'm');
    }
    assert.deepEqual(errors, []);
} finally {
    await browser.close();
}
