# Assignment 3: Static File and Custom Header Server

## Run

```bash
npm install
npm start
```

Open http://localhost:3000

Routes: `/` (text), `/about` (HTML with custom headers), `/info` (JSON); anything else returns 404.

Check headers with `curl -i http://localhost:3000/about`
