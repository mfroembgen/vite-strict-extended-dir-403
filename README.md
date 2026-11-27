# Vite 8.4 `server.fs.strict: 'extended'` returns 403 for SPA routes that match a root directory

With `server.fs.strict: 'extended'`, an extensionless URL such as `/home`, `/Users` or `/tmp` returns 403 when a directory of that name exists at the filesystem root, unless the request sends `Sec-Fetch-Dest: document`. With `strict: true` the same requests get the SPA fallback (200).

```sh
npm install
STRICT=extended npx vite --port 5199 &
curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept: text/html' http://localhost:5199/tmp                            # 403
curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept: text/html' -H 'Sec-Fetch-Dest: document' http://localhost:5199/tmp # 200
curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept: text/html' http://localhost:5199/some-route                      # 200
```

Run without `STRICT=extended` (`strict: true`) and all three return 200.
