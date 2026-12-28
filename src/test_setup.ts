import { TextDecoder, TextEncoder } from "util"

// react-router v7 needs TextEncoder at import time; jsdom provides neither.
Object.assign(globalThis, { TextDecoder, TextEncoder })

process.env = {
  ...process.env,
  SEARCH_API_URL: "http://search-the-planet.example.com/search"
}
