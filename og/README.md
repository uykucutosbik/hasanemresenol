# Paylaşım görseli

`og.html` → `public/og.png` (1200×630). Metni ya da portreyi değiştirince yeniden üretin:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --allow-file-access-from-files --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=3000 --screenshot="$PWD/public/og.png" "file://$PWD/og/og.html"
```

Komut proje kökünden çalıştırılır. Fontlar node_modules'tan, portre src/assets/portre'den gelir.
