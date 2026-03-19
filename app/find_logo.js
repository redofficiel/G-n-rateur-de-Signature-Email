import https from 'https';

https.get('https://www.epo.dz', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src="([^">]+)"/gi);
    console.log(matches ? matches : 'No logo images found');
  });
});
