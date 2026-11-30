// 깃허브 액션이 매일 08:20·15:30(KST)에 실행: 할 일을 읽어 등록된 기기로 알림을 보낸다.
import admin from 'firebase-admin';
import { buildMessage, kstToday } from './message.mjs';

const BOARD_URL = 'https://shinhs2549-dev.github.io/dday-board/';
const MORNING_CRON = '20 23 * * *';

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) { console.error('FIREBASE_SERVICE_ACCOUNT 비밀값이 없습니다.'); process.exit(1); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(raw)) });
const db = admin.firestore();

const arg = (process.argv[2] || '').trim();
const mode = arg === 'morning' || arg === 'evening' ? arg
  : (process.env.SCHEDULE || '') === MORNING_CRON ? 'morning'
  : (process.env.SCHEDULE ? 'evening' : (new Date().getUTCHours() + 9) % 24 < 12 ? 'morning' : 'evening');
const today = kstToday();
console.log(`mode=${mode} today(KST)=${today}`);

const users = await db.collection('users').listDocuments();
let sent = 0;
for (const u of users) {
  const [taskSnap, devSnap] = await Promise.all([u.collection('tasks').get(), u.collection('devices').get()]);
  const devices = devSnap.docs.map(d => ({ ref: d.ref, token: d.get('token') })).filter(d => typeof d.token === 'string' && d.token);
  if (!devices.length) { console.log(`${u.id}: 등록된 기기 없음`); continue; }
  const msg = buildMessage(taskSnap.docs.map(d => d.data()), mode, today);
  if (!msg) { console.log(`${u.id}: 보낼 내용 없음`); continue; }
  console.log(`${u.id}: ${msg.title} | ${msg.body.replace(/\n/g, ' / ')}`);

  const res = await admin.messaging().sendEachForMulticast({
    tokens: devices.map(d => d.token),
    webpush: {
      notification: {
        title: msg.title,
        body: msg.body,
        icon: BOARD_URL + 'icons/icon-192.png',
        badge: BOARD_URL + 'icons/icon-192.png',
        tag: 'dday-' + mode,
        renotify: true
      },
      fcmOptions: { link: BOARD_URL }
    }
  });
  res.responses.forEach((r, i) => {
    if (r.success) { sent++; return; }
    const code = r.error && r.error.code;
    console.warn(`기기 ${i} 실패: ${code}`);
    if (code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token') {
      devices[i].ref.delete().catch(() => {});
    }
  });
}
console.log(`보낸 알림 ${sent}개`);
