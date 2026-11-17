// Create an invite from the command line:
//   npm run invite -- someone@example.com           (normal user)
//   npm run invite -- someone@example.com --admin   (can invite others)
const { createInvite } = require('../src/db');

const email = process.argv[2];
const r = createInvite(email, { admin: process.argv.includes('--admin'), invitedBy: 'command line' });
if (r.error) { console.error(r.error); process.exit(1); }
console.log(`Invite for ${r.email}, valid for 14 days. Add this to the app's address:\n${r.link}`);
