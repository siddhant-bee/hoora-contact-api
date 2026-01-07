
import dotenv from "dotenv";
dotenv.config({ path: process.cwd() + "/.env" });

import axios from "axios";

if (!process.env.HOORA_BASE_URL || !process.env.HOORA_TOKEN) {
  throw new Error("❌ Hoora env vars missing in hooraClient");
}

console.log("✅ hooraClient env loaded");

const hooraClient = axios.create({
  baseURL: process.env.HOORA_BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.HOORA_TOKEN}`,
    Origin: "https://partner.hoora.in",
    Referer: "https://partner.hoora.in/",
    "Content-Type": "application/json"
  },
  timeout: 15000
});

export default hooraClient;
