import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const output = new URL('./build/', import.meta.url);
const destination = 'https://meshcore.ninja/';
const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="refresh" content="0; url=${destination}">
  <link rel="canonical" href="${destination}">
  <title>MeshCore Map has moved</title>
</head>
<body>
  <main>
    <h1>MeshCore Map has moved</h1>
    <p>Continue to <a href="${destination}">MeshCore Ninja</a>.</p>
  </main>
</body>
</html>
`;

await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(new URL('index.html', output), page),
  writeFile(new URL('404.html', output), page),
  writeFile(new URL('.nojekyll', output), ''),
  copyFile(new URL('./static/CNAME', import.meta.url), new URL('CNAME', output))
]);
