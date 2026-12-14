// npm install 이 끝나면 자동으로 실행된다. .env 가 없을 때만 .env.example 을 복사해서 만든다.
// SECRET 은 사람마다 다른 랜덤 값으로 채우고, 이미 .env 가 있으면 아무것도 하지 않는다.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const envPath = path.join(root, '.env');
const examplePath = path.join(root, '.env.example');

if (fs.existsSync(envPath) || !fs.existsSync(examplePath)) process.exit(0);

const secret = crypto.randomBytes(32).toString('hex');
const env = fs.readFileSync(examplePath, 'utf8').replace(/^SECRET=.*$/m, `SECRET=${secret}`);
fs.writeFileSync(envPath, env);

console.log('.env 파일을 만들었습니다. DB_PASSWORD 를 내 MySQL 비밀번호로 고쳐 주세요.');
