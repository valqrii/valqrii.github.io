// 1. Live Ticking Vancouver Clock
function updateVancouverTime() {
  const now = new Date();
  const timeString = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Vancouver',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short'
  }).format(now).toLowerCase();

  const timeEl = document.getElementById('vancouver-time');
  if (timeEl) {
    timeEl.textContent = `vancouver \u2022 ${timeString}`;
  }
}
updateVancouverTime();
setInterval(updateVancouverTime, 1000);

// 2. Spin PFP on Click
const pfp = document.getElementById('pfp');
if (pfp) {
  let rotation = 0;
  pfp.addEventListener('click', () => {
    rotation += 360;
    pfp.style.transform = `rotate(${rotation}deg)`;
  });
}

// 3. Interactive Thumbnail Swapper (Bottom 4 images only)
const thumbs = document.querySelectorAll('.swappable');
let selectedThumb = null;

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    if (!selectedThumb) {
      selectedThumb = thumb;
      thumb.classList.add('selected');
    } else if (selectedThumb === thumb) {
      thumb.classList.remove('selected');
      selectedThumb = null;
    } else {
      const tempSrc = selectedThumb.src;
      const tempAlt = selectedThumb.alt;
      selectedThumb.src = thumb.src;
      selectedThumb.alt = thumb.alt;
      thumb.src = tempSrc;
      thumb.alt = tempAlt;

      selectedThumb.classList.remove('selected');
      selectedThumb = null;
    }
  });
});

// 4. Copy Discord Handle (@valqrii) on Click
const discordBtn = document.getElementById('discord-btn');
const copyToast = document.getElementById('copy-toast');
if (discordBtn) {
  discordBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('@valqrii').then(() => {
      if (copyToast) {
        copyToast.textContent = 'copied @valqrii to clipboard';
        setTimeout(() => {
          copyToast.textContent = '';
        }, 2200);
      }
    });
  });
}

// 5. Generate White Heart Tab Icon (Favicon)
const canvas = document.createElement('canvas');
canvas.width = 64;
canvas.height = 64;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#ffffff';
ctx.font = '52px sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('♥', 32, 36);

let link = document.querySelector("link[rel~='icon']");
if (!link) {
  link = document.createElement('link');
  link.rel = 'icon';
  document.head.appendChild(link);
}
link.href = canvas.toDataURL('image/png');
