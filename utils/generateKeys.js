const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Tạo thư mục keys nếu chưa có
const keysDir = path.join(__dirname, '../keys');
if (!fs.existsSync(keysDir)) {
    fs.mkdirSync(keysDir);
}

// Sinh cặp RSA key 2048-bit
const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
    }
});

// Lưu ra file
fs.writeFileSync(path.join(keysDir, 'private.key'), privateKey);
fs.writeFileSync(path.join(keysDir, 'public.key'), publicKey);

console.log('✅ Đã tạo keys/private.key và keys/public.key thành công!');
console.log('\n--- PUBLIC KEY ---');
console.log(publicKey);
