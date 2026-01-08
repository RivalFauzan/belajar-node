import dns from "dns/promises";

const adress = await dns.lookup("example.com");
console.info(adress.address);
console.info(adress.family);
