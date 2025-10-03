import { getLatestURL } from "../utils/getLatestURL";
import http from "http";
import https from "https";

export default async function handler(req, res) {
  const targetURL = getLatestURL();

  if (!targetURL) {
    res.status(500).send("URL HLS introuvable");
    return;
  }

  const client = targetURL.startsWith("https") ? https : http;

  client.get(targetURL, stream => {
    res.writeHead(stream.statusCode, stream.headers);
    stream.pipe(res);
  }).on("error", err => {
    console.error("Erreur proxy HLS :", err);
    res.status(500).send("Erreur proxy");
  });
}
