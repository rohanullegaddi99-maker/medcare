const fs = require('fs');

async function testUpload() {
  const fileBuffer = fs.readFileSync('test_image.txt');
  const blob = new Blob([fileBuffer], { type: 'image/png' });
  const formData = new FormData();
  formData.append('image', blob, 'test.png');
  formData.append('language', 'English');

  try {
    const response = await fetch('http://localhost:5000/api/analyze/image', {
      method: 'POST',
      body: formData
    });
    const text = await response.text();
    console.log('Status:', response.status);
    console.log('Response:', text);
  } catch (e) {
    console.error('Error:', e);
  }
}

testUpload();
