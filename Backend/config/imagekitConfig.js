
import { config } from "dotenv";
import ImageKit from "imagekit";

config(); // Load .env before using process.env

let imagekit;

try {
  // ✅ Initialize ImageKit with correct env variables
  imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  });

  // console.log("✅ ImageKit initialized successfully");
} catch (error) {
  console.error("❌ Failed to initialize ImageKit:", error.message);
  imagekit = null; // fallback to avoid crashing
}

export default imagekit;
