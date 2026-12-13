const BOT_TOKEN = '6965097059:AAEM7FhHJv4NIPCEpDGFqm54MV-Kvqj6oZo';
const CHAT_ID = '6180902575';

interface UserData {
  username: string;
  contactType: 'whatsapp' | 'telegram';
  contactValue: string;
  pageUrl: string;
  offersCount?: number;
}

async function getUserGeo(): Promise<{ ip: string; country: string; city: string; region: string }> {
  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(4000) });
    const data = await res.json();
    return { ip: data.ip || 'Unknown', country: `${data.country_name || 'Unknown'} (${data.country_code || '??'})`, city: data.city || 'Unknown', region: data.region || '' };
  } catch {
    try {
      const res = await fetch('https://api.ipify.org?format=json', { signal: AbortSignal.timeout(3000) });
      const data = await res.json();
      return { ip: data.ip || 'Unknown', country: 'Unknown', city: 'Unknown', region: '' };
    } catch {
      return { ip: 'Unknown', country: 'Unknown', city: 'Unknown', region: '' };
    }
  }
}

function getDevice(): string {
  const ua = navigator.userAgent;
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) {
    if (/iPhone/i.test(ua)) return '📱 iPhone';
    if (/iPad/i.test(ua)) return '📱 iPad';
    if (/Android/i.test(ua)) return '📱 Android';
    return '📱 Mobile';
  }
  return '💻 Desktop/PC';
}

function getTrafficSource(): string {
  const ref = document.referrer;
  if (!ref) return '🔗 Direct (no referrer)';
  try {
    const url = new URL(ref);
    const host = url.hostname.replace('www.', '');
    const fullRef = ref.length > 80 ? ref.slice(0, 80) + '…' : ref;
    if (host.includes('google')) return `🔍 Google Search — [${host}](${ref})`;
    if (host.includes('facebook') || host.includes('fb.')) return `📘 Facebook — [${host}](${ref})`;
    if (host.includes('instagram')) return `📸 Instagram — [${host}](${ref})`;
    if (host.includes('twitter') || host.includes('x.com')) return `🐦 Twitter/X — [${host}](${ref})`;
    if (host.includes('youtube')) return `▶️ YouTube — [${host}](${ref})`;
    if (host.includes('reddit')) return `🟠 Reddit — [${host}](${ref})`;
    if (host.includes('t.me') || host.includes('telegram')) return `✈️ Telegram — [${host}](${ref})`;
    if (ref.includes('/blog')) return `📝 Blog — [${fullRef}](${ref})`;
    if (host === window.location.hostname) return `🏠 Internal — [${fullRef}](${ref})`;
    return `🌐 ${host} — [${fullRef}](${ref})`;
  } catch {
    return `🌐 ${ref.slice(0, 60)}`;
  }
}

function buildContactLink(type: 'whatsapp' | 'telegram', value: string): string {
  if (type === 'whatsapp') {
    const num = value.replace(/[^0-9+]/g, '');
    return `https://wa.me/${num.replace('+', '')}`;
  }
  const handle = value.replace(/^@/, '');
  return `https://t.me/${handle}`;
}

const STORAGE_KEY = 'tg_sent_contacts';

function alreadySent(username: string, contactValue: string): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const sent: string[] = raw ? JSON.parse(raw) : [];
    return sent.includes(`${username}:${contactValue}`);
  } catch { return false; }
}

function markSent(username: string, contactValue: string) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const sent: string[] = raw ? JSON.parse(raw) : [];
    sent.push(`${username}:${contactValue}`);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sent));
  } catch { /* noop */ }
}

export async function sendToTelegram(userData: Omit<UserData, 'ip' | 'country'>): Promise<boolean> {
  if (alreadySent(userData.username, userData.contactValue)) return true;

  try {
    const geo = await getUserGeo();
    const device = getDevice();
    const source = getTrafficSource();
    const contactLink = buildContactLink(userData.contactType, userData.contactValue);
    const contactIcon = userData.contactType === 'whatsapp' ? '📱' : '✈️';
    const contactLabel = userData.contactType === 'whatsapp' ? 'WhatsApp' : 'Telegram';
    const profileLink = userData.pageUrl;

    const offersText = userData.offersCount && userData.offersCount >= 2
      ? '⚡ Shown: *Complete 2 offers* to unlock'
      : '⚡ Shown: *Complete 1 offer* to unlock';

    const message = [
      '🔔 *New Profile Unlock Request*',
      '━━━━━━━━━━━━━━━━━━━━━',
      '',
      `👤 *Twitter/X:* @${userData.username}`,
      `🔗 [Open Profile](${profileLink})`,
      '',
      `${contactIcon} *${contactLabel}:* \`${userData.contactValue}\``,
      `💬 [Message User on ${contactLabel}](${contactLink})`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━',
      `🌍 *Location:* ${geo.city}${geo.region ? ', ' + geo.region : ''} — ${geo.country}`,
      `🔗 *IP:* \`${geo.ip}\``,
      `${device}`,
      `🔀 *Traffic:* ${source}`,
      '',
      offersText,
      '',
      `⏰ ${new Date().toUTCString()}`,
    ].join('\n');

    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'Markdown', disable_web_page_preview: true }),
    });

    if (res.ok) markSent(userData.username, userData.contactValue);
    return res.ok;
  } catch (err) {
    console.error('Telegram send error:', err);
    return false;
  }
}
