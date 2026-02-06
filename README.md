# YouTube Speed Controller - Firefox Eklentisi

YouTube videolarını klavye kısayollarıyla hızlandırmak için basit bir Firefox eklentisi.

## 🎯 Özellikler

Tek tuşa basarak video hızını değiştirin:

| Tuş | Hız |
|-----|-----|
| **A** | 1x (normal) |
| **S** | 1.25x |
| **D** | 1.5x |
| **Z** | 1.75x |
| **X** | 2x |

- ✅ Tek tuşa basmak yeterli (basılı tutmanıza gerek yok)
- ✅ Yorum yazarken veya arama yaparken devre dışı kalır
- ✅ Ekranda hız bildirimi gösterir

## 📦 Kurulum

### 1. Geçici Kurulum (Test için)

1. Firefox'ta **`about:debugging`** adresine gidin
2. Sol menüden **"Bu Firefox"** (This Firefox) seçeneğine tıklayın
3. **"Geçici Eklenti Yükle..."** (Load Temporary Add-on) butonuna tıklayın
4. Bu klasördeki **`manifest.json`** dosyasını seçin
5. Eklenti yüklendi! Artık YouTube'da kullanabilirsiniz

> **Not:** Geçici eklentiler Firefox'u kapattığınızda kaldırılır. Her Firefox açılışında tekrar yüklemeniz gerekir.

### 2. Kalıcı Kurulum (Önerilen)

Firefox'ta kalıcı olarak kullanmak için eklentiyi imzalamanız gerekir:

1. [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/)'a giriş yapın
2. **"Submit a New Add-on"** seçeneğine tıklayın
3. Eklentiyi `.zip` dosyası olarak yükleyin
4. "On your own" seçeneğini seçin (kendi kullanımınız için)
5. İmzalandıktan sonra indirebilir ve kalıcı olarak kurabilirsiniz

**Alternatif:** Firefox Developer Edition veya Firefox Nightly kullanıyorsanız, `about:config`'de `xpinstall.signatures.required` ayarını `false` yaparak imzasız eklentileri yükleyebilirsiniz.

## 🎬 Kullanım

1. YouTube'da herhangi bir video açın
2. Video oynatılırken tuşlara basın:
   - **A** → Normal hız (1x)
   - **S** → 1.25x
   - **D** → 1.5x
   - **Z** → 1.75x
   - **X** → Çok hızlı (2x)

Ekranda mevcut hız kısa süreliğine görüntülenecektir.

## 🛠️ Dosya Yapısı

```
youtube-speed-controller/
├── manifest.json    # Eklenti yapılandırma dosyası
├── content.js       # Ana işlevsellik
└── README.md        # Bu dosya
```

## 💡 İpuçları

- Tuşlar sadece YouTube sayfasında çalışır
- Yorum yazarken veya arama yaparken tuşlar çalışmaz (kendi yazınıza karışmaz)
- Herhangi bir YouTube videosu (shorts dahil) ile uyumludur

## 🔧 Özelleştirme

Farklı tuşlar veya hızlar kullanmak isterseniz, `content.js` dosyasındaki `speedMap` nesnesini düzenleyin:

```javascript
const speedMap = {
    'a': 1.0,
    's': 1.25,
    'd': 1.5,
    'z': 1.75,
    'x': 2.0
};
```

Tuş ve hız değerlerini istediğiniz gibi değiştirebilirsiniz.
