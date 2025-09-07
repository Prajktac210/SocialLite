
import express from "express";
import { config } from "dotenv";
config();
import cors from "cors";
import session from "express-session";
import cookieParser from "cookie-parser";
import multer from "multer";
import imageKit from "./config/imagekitConfig.js";

//api routes
import { signup, login } from "./controllers/authanticationControl.js";
import responder from "./utils/responder.js";
//database
import connectdb from "./config/connectdb.js";

const PORT = process.env.PORT || 3000;
const app = express();

// ✅ Middleware
app.use(cors({
  origin: [],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7,
      httpOnly: true
    }
  })
);

// ✅ Multer memory storage (use buffer instead of saving locally)
const upload = multer({ storage: multer.memoryStorage() });

// ✅ Routes
app.post("/api/signup", signup);
app.post("/api/login", login);

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const uploadResponse = await imageKit.upload({
      file: req.file.buffer, // ✅ buffer, not path
      fileName: req.file.originalname,
      folder: "/SocialLite"
    });

    // ✅ ImageKit already returns the URL
    return res.json({
      url: uploadResponse.url
    });
  } catch (error) {
    return res.json({
      error: error.message
    });
  }
});

app.get("/health", (req, res) => {
  return responder(res, null, 200, true, "server is healthy");
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`App is started on localhost ${PORT}`);
  connectdb();
});
