NAGHAM, THE LITTLE STAR

MUSIC: assets/background-music.mp3 is included. To change it, replace it under
the same name. Story speed is 'pace' in script.js (bigger = slower).

TEST LOCALLY: in this folder run  python3 -m http.server 8000
then open http://localhost:8000 . On an iPhone on the same Wi-Fi, open
http://YOUR-COMPUTER-IP:8000 . Opening index.html directly also plays, but
without beat pulsing, and iPhones ignore the volume fade that way.

PUBLISH
Netlify: drag this folder onto app.netlify.com/drop
GitHub Pages: upload the folder's contents to a repository, then
  Settings > Pages > Deploy from a branch > main / root.
Cloudflare Pages: Workers & Pages > create a Pages project > upload assets.

UPDATE: words and scene lengths are at the top of script.js; volume is VOL.
Colors are in style.css. Replace the SVG to change the picture. Then upload again.

CHECK ON A REAL IPHONE: sound (also with the silent switch on), Mute, Pause,
the music fade, Replay, and Safari and Chrome layouts.
