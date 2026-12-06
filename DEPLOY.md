# Tanıtım sitesini yayınlama

## 1) Ayrı bir depo aç
GitHub'da yeni bir depo aç (ör. `wortkasten-info`). Bu sitede gizli bir şey yok, depo **public** olabilir.
Bu klasördeki her şeyi deponun ana klasörüne yükle (DEPLOY.md hariç).

## 2) Vercel
Vercel → Add New → Project → bu depoyu seç → Framework Preset: **Other** → Deploy.
Proje adını `wortkasten-info` yaparsan adres **https://wortkasten-info.vercel.app** olur.

Not: `info.wortkasten.vercel.app` gibi bir adres mümkün değil; vercel.app altında
sadece tek seviyeli adres verilir. Kendi alan adını alırsan (ör. wortkasten.de)
`info.` alt alan adını Vercel'de bağlayabilirsin.

## 3) Yayından önce değiştir
- `index.html` → "Read the code on GitHub" düğmesindeki `https://github.com/` adresini kendi deponla değiştir.
- Adres `wortkasten-info.vercel.app` değilse `og:image` satırındaki adresi de güncelle
  (paylaşılan linklerde görünen önizleme resmi).
