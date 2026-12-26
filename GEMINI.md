# Gun Army — Proje Hafızası

## Oyun ve Teknoloji
- **Oyun adı:** `Gun Army` (asla "Defense" ekleme).
- **Yığın:** Saf statik **PixiJS v8 WebGL 2.5D** (`vendor/pixi.min.js`) + otomatik Canvas2D yedek (`src/rendererLegacy.js`) + CSS + Vanilla ES Modules (`./` göreli yollar, bundler yok). GitHub Pages ve Google AI Studio ile uyumludur.
- **Yerel sunucu:** `python dev_server.py` (`http://localhost:8765/`).
- **Repo:** `https://github.com/talhaswnn/gun-army-mobile` (`main`).

## Kayıt ve Uyumluluk
- **Kayıt anahtarı:** `localStorage` → `gun_army_mobile_save_v2`
- **Şema sürümü:** `schemaVersion: 15` (`src/state.js`)
- Oyuncu kaydı asla silinmemeli veya bozulmamalı; her yeni alan geriye dönük migrasyon ve güvenli varsayılanlarla eklenmelidir.

## Cache-Bust Kuralı
- `styles.css` veya `src/*.js` değiştiğinde `index.html` (`styles.css?v=155`, `src/main.js?v=172`) ve etkilenen `src/*.js` import'larındaki `?v=...` sürümlerini artır (`renderer.js`, `rendererLegacy.js`, `ui.js` → `?v=172`, `rendererTextures.js` → `?v=169`, `arcadeUiArt.js` → `?v=140`, `benchArt.js` → `?v=1`, `arcadeWeapons.js` → `?v=133`, `arcadeEnemies.js` → `?v=139`).

## Dosya Haritası
- `index.html`, `styles.css`: Mobil öncelikli + masaüstü uyumlu Arcade Vector arayüz, tam genişlik **prosedürel Canvas2D açık 2.5D ahşap tezgah + perçinli çelik önlük** (`#bench-art-canvas`, `.bench-wood-grid`: sol ön yüzlü 2.5D Cephane kasası, ortada kapalı/açık 2.5D silah sandığı, sağda 2.5D mekanik OTO şalter kutusu; alt çelik önlük satırında hizalı `#crate-lv-status`, `.crate-btn-footer` ve `.auto-bay-footer` etiketleri), üst HUD'a taşınmış Dalga Başlat / `OTO DALGA` şeridi (`.hud-wave-bar`).
- `src/benchArt.js`: High-DPI (`2x` DPR) deterministik Canvas2D ahşap tezgah çizicisi (`renderWorkbenchCanvas`: 4 katmanlı meşe tabla, ön ahşap dudak, perçinli çelik önlük, sabit `17px` pirinç L-köşeler) ve ön yüzlü 2.5D obje üreticileri (kapalı/açık silah sandığı, Tier 1–7 Cephane kasaları `Sv.1–20`, kilitli/hazır/aktif OTO şalter kutusu).
- `src/data.js`: 14 silah, 5 biyom ve Bölge Lordları, 14 silah için 3 kademeli (`Sv.10 / 20 / 25`) Atölye uzmanlık ağacı, hedef önceliği modları (`front`, `high_hp`, `armored`, `low_hp`), D.90+ yumuşatılmış HP eğrisi, Cephane 2.0 (Sv.1–20, 19 adım `350 → 5.0B`, çok aşamalı finansman, toplu kopya düşüşü, kilitli ikiz 70/30, 3:1 max silah taşması, dalga/boss bazlı süre kırpma — kuponsuz, ileride reklam için hazır), 8/8 Komutan Peti ve Yumurta kademeleri (`D.50` Standart / `D.100` Elit).
- `src/arcadeUiArt.js`: `CRATE_VISUAL_TIERS` tanımları, Arcade Vektör UI ikonları ve komutan/boss/rütbe SVG yardımcıları.
- `src/state.js`: Kayıt/yükleme, migrasyonlar (`v1..v15`), 5'li dizilim presetleri (`formations`), DPS ve önerilen dalga gücü hesabı, `weaponFireShakeEnabled` ayarı.
- `src/engine.js`: Savaş motoru, Barikat HP/Zırh, anti-stall geri tepme (spawn güvenli bölge `y >= 68`, ICD, DR), hedef önceliği, `applyFormationWithCleanWaveReset`, `OTO DALGA`, önceki dalgaya dönüş ve dalga/boss bazlı kasa süre kırpma.
- `src/renderer.js`: **PixiJS v8 WebGL 2.5D** çizici — birleşik Y-sıralı sahne grafiği, GPU eklemli düşman rig'leri (`computeArcadeEnemyPose`), dinamik additive zemin/namlu/patlama ışıkları, 2.5D temas/yükseklik gölgeleri, havuzlu GPU partikülleri ve biyom atmosfer efektleri (`lowFxMode` uyumlu). WebGL başarısız olursa otomatik `LegacyCanvasRenderer` yedeğine geçer.
- `src/rendererTextures.js`: PixiJS v8 prosedürel GPU doku üreticileri (soft glow, shadow, smoke, spark, mote, shockwave, crater, splat, muzzle flash, mermi/drop/petFx/komutan dokuları, renk ayrıştırıcı, biyom atmosfer profilleri).
- `src/rendererLegacy.js`: Yedek Canvas2D çizici ve paylaşılan biyom zemin/slot pad offscreen üreticileri (`18px` `TERRAIN_SHAKE_BLEED`, `0px` `BENCH_CORNER_OVERLAP`, `terrainCache`'e pişirilen alt temas gölgesi ve biyom `--biome-*` dock değişkenleri).
- `vendor/pixi.min.js`: Yerel paketlenmiş PixiJS v8.24.0 ESM kütüphanesi (bundler ve internet gerektirmez).
- `src/ui.js`: Cephanelik, Konsept 3 Prestij Kartlı Atölye, 5'li Dizilim & Hedef Önceliği (çerçevesiz `#btn-open-formation` ikonu `assets/ui/icon_formation.png`, taslak + Kaydet & Uygula / Dalgayı Yenile), Boss Avı, Komutan & Yoldaşlar (8/8 Pet, `assets/pets/` içinde 34 PNG: 8 pet × 4 açı + `egg_standard.png` / `egg_elite.png`), Zombi Kataloğu, Hasar & Güç Raporu, Ayarlar, Hızlı Silah Kartı (`#quick-weapon-popover`, mobil ghost-click korumalı), kademeli OTO kasa.
- `src/audio.js`, `src/main.js`: Web Audio efektleri ve oyun döngüsü.

## Kota Dostu Çalışma Kuralları
- Kullanıcı açıkça istemedikçe paralel alt ajan, görsel üretim veya Playwright/tarayıcı ekran görüntüsü kontrolü çalıştırma.
- Küçük/orta görevlerde gereksiz dosya taraması yapma; yalnızca ilgili dosyayı okuyup düzenle ve temel sözdizimi/mantık kontrolüyle bitir.
- Kısa ve net Türkçe yanıt ver.
