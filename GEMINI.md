# Gun Army — Proje Hafızası

## Oyun ve Teknoloji
- **Oyun adı:** `Gun Army` (asla "Defense" ekleme).
- **Yığın:** Saf statik **PixiJS v8 WebGL 2.5D** (`vendor/pixi.min.js`) + otomatik Canvas2D yedek (`src/rendererLegacy.js`) + CSS + Vanilla ES Modules (`./` göreli yollar, bundler yok). GitHub Pages ve Google AI Studio ile uyumludur.
- **Yerel sunucu:** `python dev_server.py` (`http://localhost:8765/`).
- **Repo:** `https://github.com/talhaswnn/gun-army-mobile` (`main`).

## Kayıt ve Uyumluluk
- **Kayıt anahtarı:** `localStorage` → `gun_army_mobile_save_v2`
- **Şema sürümü:** `schemaVersion: 16` (`src/state.js`)
- Oyuncu kaydı asla silinmemeli veya bozulmamalı; her yeni alan geriye dönük migrasyon ve güvenli varsayılanlarla eklenmelidir.

## Cache-Bust Kuralı
- `styles.css` veya `src/*.js` değiştiğinde `index.html` (`styles.css?v=165`, `src/main.js?v=191`) ve etkilenen `src/*.js` import'larındaki `?v=...` sürümlerini artır (`ui.js` → `?v=191`, `data.js`, `state.js`, `engine.js`, `renderer.js`, `rendererLegacy.js`, `rendererTextures.js`, `arcadeEnemies.js` → `?v=188`, `arcadeUiArt.js`, `benchArt.js` → `?v=184`, `sound.js` → `?v=136`, `arcadeWeapons.js` → `?v=133`).

## Dosya Haritası
- `index.html`, `styles.css`: Mobil öncelikli + masaüstü uyumlu Arcade Vector arayüz, tam genişlik **prosedürel Canvas2D açık 2.5D ahşap tezgah + perçinli çelik önlük** (`#bench-art-canvas`, `.bench-wood-grid`: sol ön yüzlü 2.5D Cephane kasası, ortada kapalı/açık 2.5D silah sandığı, sağda 2.5D mekanik OTO şalter kutusu; alt çelik önlük satırında hizalı `#crate-lv-status`, `.crate-btn-footer` ve `.auto-bay-footer` etiketleri), üst HUD'a taşınmış Dalga Başlat / `OTO DALGA` şeridi (`.hud-wave-bar`).
- `src/benchArt.js`: High-DPI (`2x` DPR) deterministik Canvas2D ahşap tezgah çizicisi (`renderWorkbenchCanvas`: 4 katmanlı meşe tabla, ön ahşap dudak, perçinli çelik önlük, sabit `17px` pirinç L-köşeler) ve ön yüzlü 2.5D obje üreticileri (kapalı/açık silah sandığı, Tier 1–7 Cephane kasaları `Sv.1–20`, kilitli/hazır/aktif OTO şalter kutusu).
- `src/data.js`: 14 silah, 5 biyom ve Bölge Lordları, 14 silah için 3 kademeli (`Sv.10 / 20 / 25`) Atölye uzmanlık ağacı, hedef önceliği modları (`front`, `high_hp`, `armored`, `low_hp`), D.90+ yumuşatılmış HP eğrisi, Cephane 2.0 (Sv.1–20, 19 adım `350 → 5.0B`, çok aşamalı finansman, toplu kopya düşüşü, kilitli ikiz 70/30, 3:1 max silah taşması, dalga/boss bazlı süre kırpma — kuponsuz, ileride reklam için hazır), 8/8 Komutan Peti ve Yumurta kademeleri (`D.50` Standart / `D.100` Elit), modüler Boss Avı (`BOSS_HUNT_BOSSES`: **Kemik Lordu** / `boss_bone`, `bone_pillar`, D.70 açılış, 10 aşama `25..70` sabit `+5` kemik, `00:00` günlük 2 hak, `60 sn` süre, `%125 RAHAT` Hızlı Geç, `syncBossHuntDailyReset`). Eski `keys` ve `bossCores` kaldırıldı (`FIRST_CLEAR_LORD_REWARD = { bones: 8 }`).
- `src/arcadeUiArt.js`: `CRATE_VISUAL_TIERS` tanımları, Arcade Vektör UI ikonları ve komutan/boss/rütbe SVG yardımcıları.
- `src/state.js`: Kayıt/yükleme, migrasyonlar (`v1..v16` — `v16`'da eski `keys × 3` ve `bossCores × 2` tek seferlik kemiğe çevrilip kaldırıldı), günlük `bossHunt` durumu, 5'li dizilim presetleri (`formations`), DPS ve önerilen dalga gücü hesabı, `weaponFireShakeEnabled` ayarı.
- `src/engine.js`: Savaş motoru, Barikat HP/Zırh, anti-stall geri tepme (spawn güvenli bölge `y >= 68`, ICD, DR), hedef önceliği, `applyFormationWithCleanWaveReset`, `OTO DALGA`, önceki dalgaya dönüş, dalga/boss bazlı kasa süre kırpma ve Boss Avı motoru (`startBossHuntFight`, `failBossHunt`, `abortBossHunt`, girişte hak düşümü, 60 sn geri sayım, kırılabilir dikenli kemik sütunları `bone_pillar` / `boneSpikeTelegraphs`).
- `src/renderer.js`: **PixiJS v8 WebGL 2.5D** çizici — birleşik Y-sıralı sahne grafiği, GPU eklemli düşman rig'leri (`computeArcadeEnemyPose`, `boss_bone`), `bone` biyomu (`assets/biomes/bone.webp`), kemik dikeni uyarı halkaları ve sütun çizimi, dinamik additive zemin/namlu/patlama ışıkları, 2.5D temas/yükseklik gölgeleri, havuzlu GPU partikülleri ve biyom atmosfer efektleri (`lowFxMode` uyumlu). WebGL başarısız olursa otomatik `LegacyCanvasRenderer` yedeğine geçer.
- `src/rendererTextures.js`: PixiJS v8 prosedürel GPU doku üreticileri (soft glow, shadow, smoke, spark, mote, shockwave, crater, splat, muzzle flash, mermi/drop/petFx/komutan/`bonePillar` dokuları, renk ayrıştırıcı, `bone` dahil biyom atmosfer profilleri).
- `src/rendererLegacy.js`: Yedek Canvas2D çizici ve paylaşılan biyom zemin/slot pad offscreen üreticileri (`bone` paleti ve kemik dikeni çizimi dahil, `18px` `TERRAIN_SHAKE_BLEED`, `0px` `BENCH_CORNER_OVERLAP`, `terrainCache`'e pişirilen alt temas gölgesi ve biyom `--biome-*` dock değişkenleri).
- `vendor/pixi.min.js`: Yerel paketlenmiş PixiJS v8.24.0 ESM kütüphanesi (bundler ve internet gerektirmez).
- `src/ui.js`: Cephanelik, Konsept 3 Prestij Kartlı Atölye, 5'li Dizilim & Hedef Önceliği (çerçevesiz `#btn-open-formation` ikonu `assets/ui/icon_formation.png`, taslak + Kaydet & Uygula / Dalgayı Yenile), Boss Avı (**Konsept A — 2 Ekranlı Baskın Lobisi → Boss Odası**, `#modal-dungeon.bh-v2`, özel SVG ikonlar, 2 fiziksel kafatası hak jetonu, yatay aşama madalyonları, iğneli güç göstergesi, Hızlı Geç, `#btn-boss-hunt-exit` — Boss Avı sırasında `#btn-wave-farm` gizlenir; `assets/units/arcade_rigs/boss_bone_portrait.png` & `boss_bone_rig.png`), Komutan & Yoldaşlar (8/8 Pet, `assets/pets/` içinde 34 PNG: 8 pet × 4 açı + `egg_standard.png` / `egg_elite.png`), Zombi Kataloğu, Hasar & Güç Raporu, Ayarlar, Hızlı Silah Kartı (`#quick-weapon-popover`, mobil ghost-click korumalı), kademeli OTO kasa.
- `src/audio.js`, `src/main.js`: Web Audio efektleri ve oyun döngüsü.

## Kota Dostu Çalışma Kuralları
- Kullanıcı açıkça istemedikçe paralel alt ajan, görsel üretim veya Playwright/tarayıcı ekran görüntüsü kontrolü çalıştırma.
- Küçük/orta görevlerde gereksiz dosya taraması yapma; yalnızca ilgili dosyayı okuyup düzenle ve temel sözdizimi/mantık kontrolüyle bitir.
- Kısa ve net Türkçe yanıt ver.
