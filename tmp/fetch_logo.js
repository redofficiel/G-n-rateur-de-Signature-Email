const https = require('https');
https.get('https://www.epo.dz', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src="([^">]+)"/g);
    console.log(matches ? matches.slice(0, 5) : 'No images found');
  });
});
