let currentURL = "https://v4.vidzy.org/hls2/03/00019/s8bi905xllea_n/index-v1-a1.m3u8?t=8wGz73Lo5UMUPpKBVzAqMaNwt1Vr0kS1mZ13kPnXx6k&s=1759491263&e=172800&f=99994&i=0.0&sp=0";
let lastUpdated = Date.now();

function getLatestURL() {
  // Si l’URL est trop vieille (> 23h), tu peux ici la renouveler dynamiquement
  return currentURL;
}

module.exports = { getLatestURL };
