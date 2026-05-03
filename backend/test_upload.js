import fs from 'fs';

async function testUpload() {
  const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';
  
  // Create a 1x1 pixel base64 png
  const pngBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==";
  const imageBuffer = Buffer.from(pngBase64, 'base64');
  
  let body = \`--\${boundary}\\r\\n\`;
  body += 'Content-Disposition: form-data; name="language"\\r\\n\\r\\n';
  body += 'English\\r\\n';
  body += \`--\${boundary}\\r\\n\`;
  body += 'Content-Disposition: form-data; name="image"; filename="test.png"\\r\\n';
  body += 'Content-Type: image/png\\r\\n\\r\\n';
  
  const payload = Buffer.concat([
    Buffer.from(body, 'utf8'),
    imageBuffer,
    Buffer.from(\`\\r\\n--\${boundary}--\\r\\n\`, 'utf8'),
  ]);

  try {
    const response = await fetch('http://localhost:5000/api/analyze/image', {
      method: 'POST',
      headers: {
        'Content-Type': \`multipart/form-data; boundary=\${boundary}\`
      },
      body: payload
    });
    const text = await response.text();
    console.log('Status:', response.status);
    console.log('Response:', text);
  } catch (e) {
    console.error('Error:', e);
  }
}

testUpload();
