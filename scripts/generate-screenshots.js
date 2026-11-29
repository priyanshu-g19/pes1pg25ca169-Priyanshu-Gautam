const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1000, height: 650, deviceScaleFactor: 2 });

  // 1. Clear localStorage and take Empty State screenshot
  await page.goto('http://localhost:3000/todos', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    localStorage.clear();
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(outDir, 'fig1_empty_state.png') });
  console.log('Saved: fig1_empty_state.png');

  // 2. Add the three assignment visualization tasks:
  // - Prepare lab manual (unchecked)
  // - Review notes (completed)
  // - Submit assignment (unchecked)
  // Using the helper sample buttons or direct input
  await page.evaluate(() => {
    const tasks = [
      { id: 'task-1', text: 'Prepare lab manual', completed: false },
      { id: 'task-2', text: 'Review notes', completed: true },
      { id: 'task-3', text: 'Submit assignment', completed: false }
    ];
    localStorage.setItem('waf_todos_list', JSON.stringify(tasks));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(outDir, 'fig2_tasks_visualization.png') });
  console.log('Saved: fig2_tasks_visualization.png');

  // 3. Complete another task & highlight delete button
  const checkboxes = await page.$$('input[type="checkbox"]');
  if (checkboxes.length > 0) {
    await checkboxes[0].click(); // Toggle 'Prepare lab manual' as completed too
    await new Promise(r => setTimeout(r, 400));
  }
  await page.screenshot({ path: path.join(outDir, 'fig3_task_actions.png') });
  console.log('Saved: fig3_task_actions.png');

  // 4. Persistence Reload: reload the page to prove everything stayed saved in localStorage!
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, 'fig4_persistence_reload.png') });
  console.log('Saved: fig4_persistence_reload.png');

  // 5. Create DevTools / Storage Inspection representation
  // We can create an overlay/view showing browser LocalStorage inspection
  await page.evaluate(() => {
    const banner = document.createElement('div');
    banner.id = 'devtools-preview';
    banner.style.position = 'fixed';
    banner.style.bottom = '10px';
    banner.style.left = '50%';
    banner.style.transform = 'translateX(-50%)';
    banner.style.width = '880px';
    banner.style.backgroundColor = '#1e1e1e';
    banner.style.color = '#d4d4d4';
    banner.style.fontFamily = 'Consolas, monospace';
    banner.style.fontSize = '12px';
    banner.style.padding = '14px 18px';
    banner.style.borderRadius = '8px';
    banner.style.boxShadow = '0 8px 30px rgba(0,0,0,0.5)';
    banner.style.border = '1px solid #333';
    banner.style.zIndex = '99999';

    const storageData = localStorage.getItem('waf_todos_list') || '[]';
    banner.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; border-bottom:1px solid #333; padding-bottom:6px; color:#569cd6; font-weight:bold;">
        <span>⚙ DevTools • Application &gt; Storage &gt; Local Storage &gt; http://localhost:3000</span>
        <span style="color:#4ec9b0;">Status: Synced (3 Items)</span>
      </div>
      <div style="display:flex; gap:20px; font-weight:600; color:#9cdcfe; margin-bottom:4px;">
        <span style="width:160px;">Key</span>
        <span>Value (JSON Serialized Array)</span>
      </div>
      <div style="display:flex; gap:20px; color:#ce9178; word-break:break-all; background:#252526; padding:8px; border-radius:4px;">
        <span style="width:160px; color:#9cdcfe; font-weight:bold;">waf_todos_list</span>
        <span>${storageData}</span>
      </div>
    `;
    document.body.appendChild(banner);
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, 'fig5_localstorage_devtools.png') });
  console.log('Saved: fig5_localstorage_devtools.png');

  await browser.close();
  console.log('All screenshots captured successfully!');
})();
