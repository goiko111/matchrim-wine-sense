// 208: solo las copias de TestFlight se dejan revisar por cable; la del App Store, nunca.
import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const REPO = fileURLToPath(new URL('../', import.meta.url)), read = name => fs.readFileSync(path.join(REPO, name), 'utf8'), app = read('ios/App/App/AppDelegate.swift'); let n = 0; const ok = (label, pass) => { assert(pass, label); n += 1; };
ok('se enciende en un solo sitio, y solo tras mirar que sea de TestFlight', (app.match(/isInspectable/g) ?? []).length === 1 && /matchrimFromTestFlight208\(Bundle\.main\.appStoreReceiptURL\) \{\s*webView\?\.isInspectable = true\s*\}/.test(app));
ok('ni la configuración ni el proyecto lo encienden para todas', !/webContentsDebuggingEnabled/.test(read('capacitor.config.ts')) && !/CAPACITOR_DEBUG<\/key>\s*<string>true/.test(read('ios/App/App/Info.plist')));
ok('ningún otro archivo de la app lo toca', fs.readdirSync(path.join(REPO, 'ios/App/App')).filter(name => name.endsWith('.swift') && name !== 'AppDelegate.swift').every(name => !/isInspectable/.test(read(`ios/App/App/${name}`))));
const rule = app.match(/func matchrimFromTestFlight208[\s\S]*?\n\}\n/)?.[0]; ok('la regla está', Boolean(rule));
if (process.platform === 'darwin') { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm208-')), file = path.join(dir, 'main.swift');
  fs.writeFileSync(file, `import Foundation\n${rule}\nlet at = { (name: String) in URL(fileURLWithPath: "/var/mobile/Containers/Data/Application/X/StoreKit/" + name) }\nprint(matchrimFromTestFlight208(at("sandboxReceipt")), matchrimFromTestFlight208(at("receipt")), matchrimFromTestFlight208(nil), matchrimFromTestFlight208(at("sandboxReceipt/receipt")))\n`);
  const said = execFileSync('xcrun', ['swift', file], { encoding: 'utf8' }).trim(); fs.rmSync(dir, { recursive: true }); ok(`TestFlight sí; App Store, sin recibo o con otro nombre, no (${said})`, said === 'true false false false'); }
console.log(`matchrim-208-cable: ${n}/${n}`);
