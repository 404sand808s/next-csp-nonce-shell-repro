# A rebuilt static shell keeps one visitor's CSP nonce

```sh
npm install
npm run build
npm start
```

In another terminal:

```sh
nonces() { curl -s -H "x-visitor: $1" localhost:3000/page | grep -o 'nonce="[^"]*"' | sort | uniq -c; }

nonces before  # only "before"
curl -X POST localhost:3000/revalidate
nonces visitor-a  # rebuilds the shell
sleep 2
nonces visitor-b  # also contains "visitor-a"
```

Expected: visitor B's HTML never contains visitor A's nonce.
