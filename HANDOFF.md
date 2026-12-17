# Gun Army Defense — Proje Devir Notu (HANDOFF)

> **Proje Dizini:** `C:\Users\ubiar\.gemini\antigravity\scratch\gun-army-mobile`  
> **Yerel Sunucu:** `python dev_server.py` (çok iş parçacıklı `ThreadingTCPServer`, `http://localhost:8765/`)  
> **Güncel Sürüm (Cache-Bust):** `?v=58`  
> **Devlog Kaydı:** `devlog/DEVLOG_TRACKER.md`

---

## 1. Oyun Özeti & Değişmez Tasarım Kuralları
- **Tür:** 2D dikey (portrait) mobil dalga savunma + kasa açma / silah koleksiyonu oyunu.
- **Telif & Sanat Standardı:** %100 özgün sanat ve ses; ucuz "AI-slop" estetiği yasak (elle kodlanmış SVG→PNG vektör işçiliği ve temiz askeri/taktiksel tasarım tercih edilir).
- **Komutan Kuralı:** Otonom Komutan düşmanlardan veya Boss'lardan **asla hasar almaz** — yalnızca sahaya düşen altın/kemik/Boss sandıklarını toplar ve yeni silahları yuvalara taşır.
- **Üs Canı (Base HP) Yok:** Bir düşman barikatı geçtiğinde anında tek dokunuşla aşama yeniden başlar.
- **Rebirth / Sıfırlama Yok:** Kalıcı ilerleme dalgalar, 14 özel silah yuvası (`Sv. 1–25`), Cephane Seviyesi (`Sv. 1–15`) ve planlanan Faz 2 sistemleriyle sağlanır.
- **Kullanıcı Kaydını Koru:** Otomatik testlerde/Playwright taramalarında kullanıcının canlı tarayıcısındaki `localStorage` (`gun_army_mobile_save_v2`) kaydını **asla silme veya değiştirme**; her zaman izole bir headless tarayıcı bağlamı kullan.

---

## 2. Güncel Mimari & Dosya Haritası
- `index.html` — Dikey mobil kabuk, Üst HUD, `#game-canvas` (`390x400`), Cephane/Kasa/Dalga kontrol tezgahı, alt menü ve modallar (`#modal-arsenal`, `#modal-workshop`, `#modal-dungeon`, `#modal-skins`, `#modal-crate-level`, `#modal-settings`).
- `styles.css` — Lacivert-çelik (`Gunmetal Slate`) askeri/taktiksel arayüz stilleri, Forging-Anvil tarzı Cephane dosyası modalı, Takviyeli Taktik Baskın Dosyası (`#modal-dungeon` `.raid-modal`), 2 sütunlu Cephanelik vitrini, delikli pegboard duvar, 6 farklı silah standı mimarisi ve 7 modüler Atölye kartları.
- `src/data.js` — 9 nadirlik kademesi (`common` → `cosmic`), **14 benzersiz silah** (`WEAPON_SLOT_LAYOUT`, `ammoType`, `MAX_WEAPON_LEVEL = 25`), `CRATE_UPGRADE_STEPS` (`Sv. 1–15`), **7 Modüler Silah Eklentisi** (`WORKSHOP_ATTACHMENTS`: `1–5` Boss Çekirdeği + `15K–250K` Altın açılış, deterministik `★ ÖZEL` üretim `getSpecialCraftCost`), **2 Kademeli Boss Sistemi** (`BOSS_TIERS`: Kademe I `Kanyon Dev Zombisi` + Kademe II `Kristal Kuşatma Devi`), `COMMANDER_UPGRADES` (`speed`, `drone`) ve düşman tipleri.
- `src/state.js` — `schemaVersion: 6` kayıt yönetimi (`gun_army_mobile_save_v2`) ve eski kayıtlardan kayıpsız otomatik geçiş (`bossChests` → `bossCores` dönüşümü dahil).
- `src/engine.js` — Savaş döngüsü, 7×2 (14 yuva) taret sistemi, 7 Atölye modülünün canlı savaş efektleri, Kademe I / II Boss Avı çağrısı (`summonBossFight(tier)`), gökten inişli Boss çarpma fiziği + yol kraterleri + adım sarsıntısı + yükselen enerji parçacıkları, `10./20.+` dalga kademeli Boss akışı (`getBossHuntCoreDropCount(wave, tier)`), dengeli dalga/altın ekonomisi, düşen eşya yol sınırları (`DROP_MIN_X/Y`), dönen kovanlar, barut/roket dumanı ve isabet kıvılcımları.
- `src/renderer.js` — 14 silah sprite'ı, 7×2 taret yuvaları, Y-sıralı + perspektif ölçekli 2.5D ayak hizalı düşman derinliği (çift katmanlı gölge, adım zıplaması/ezilmesi, zırhlı hasar gecikmeli can barı), Kademe I/II büyütülmüş Boss gövdesi, iniş hedef halkası, yol krateri, döner perspektif aura ve sahne içi Boss iniş uyarı panosu, düşman durum elipsleri, zincir yıldırım arkları, yönlü çatallı namlu alevi, sınıfına özel gerçekçi fiziksel mermiler.
- `src/ui.js` — HUD, Kasa açma kartı (`#roll-compare-card`), Cephanelik (`WEAPON_STAND_CONFIG`), Atölye (3 yuva + 7 eklenti), Cephane seviye modalı, Boss Avı ve Komutan (`speed` + `drone`) ekranları.
- `src/sound.js` — WebAudio prosedürel silah/patlama/altın/sandık sesleri.
- `dev_server.py` — Çok iş parçacıklı HTTP geliştirme sunucusu (`8765`).

---

## 3. Teknik Kurallar (Her Değişiklikte Uygula)
1. **Cache-Bust (`?v=NN`):** JS/CSS veya DOM sözleşmesi değiştiğinde `?v=58` sürümünü şu **6 dosyanın tamamında** eşzamanlı artır:
   - `index.html` (`styles.css` + `src/main.js`)
   - `src/main.js`
   - `src/ui.js`
   - `src/engine.js`
   - `src/renderer.js`
   - `src/state.js`
2. **Devlog Güncellemesi:** Her anlamlı oyun değişikliğini `devlog/DEVLOG_TRACKER.md` dosyasının sonuna 1–2 cümlelik madde olarak ekle.
3. **Görsel & Konsol Doğrulaması:** Değişiklik sonrası 0 konsol hatası olduğunu ve masaüstü/mobil görünümünü kontrol et; geçici QA dosyalarını işlem bitince sil.
4. **Silüet CSS Kuralı:** Kilitli silah ikonlarında `filter: brightness(0)` uygulanan `<img>` etiketinin kendi `background`'ı olmamalı (`background: transparent`), arka plan sarmalayıcı `<div>` üzerinde kalmalı.

---

## 4. Bekleyen / Planlanan İşler
1. **Faz 2 Sistemleri (Talha'nın önceliğine göre):**
   - **Tamamlandı (`?v=41`):** Atölye (7 Modüler Silah Eklentisi) ve `Komutan Hızı` + `Toplayıcı Drone`'un `Komutan` sekmesine taşınması.
   - **Komutan Kostümleri & Çevrimdışı Gelir** (`Komutan` sekmesi).
   - **Tamamlandı (`?v=46`):** **2 Kademeli Boss Sistemi** (`Kademe I: Kanyon Dev Zombisi` & `Kademe II: Kristal Kuşatma Devi`) + *Smithing Master* dark-fantasy 2D Boss sprite'ları (`assets/units/boss.png`, `assets/units/boss_t2.png`).
2. **Gün 2 Devlog Videosu (TR + EN):**
   - `devlog/DEVLOG_TRACKER.md` içinde `?v=22` → `?v=38` arası tüm büyük güncellemeler kayıtlı (Forging-Anvil Cephane ekranı, 14/14 özgün silah + 7×2 yuva + özel standlar, dengeli ekonomi, gerçekçi fiziksel mermiler).
   - Profil fotoğrafı olarak `branding/profiles/pp_03_blueprint_monogram.png` seçildi (`pp_01` ve `pp_02` ileride App Icon için saklanıyor).
   - Seslendirme sesi: `en-US-BrianMultilingualNeural` (TR & EN).
