// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
var MemStorage = class {
  artists;
  songs;
  beats;
  subscriptionPlans;
  currentArtistId;
  currentSongId;
  currentBeatId;
  currentPlanId;
  constructor() {
    this.artists = /* @__PURE__ */ new Map();
    this.songs = /* @__PURE__ */ new Map();
    this.beats = /* @__PURE__ */ new Map();
    this.subscriptionPlans = /* @__PURE__ */ new Map();
    this.currentArtistId = 1;
    this.currentSongId = 1;
    this.currentBeatId = 1;
    this.currentPlanId = 1;
    this.clearAll();
    this.initializeData();
  }
  clearAll() {
    this.artists.clear();
    this.songs.clear();
    this.beats.clear();
    this.subscriptionPlans.clear();
  }
  initializeData() {
    const defaultArtists = [
      {
        name: "Ronnie Quest",
        role: "",
        bio: '"For fans of experimental Hip-Hop and R&B, Ronnie Quest is the next stop of this wave, so hop on now or be sorry that you missed out later" - Lyrical Lemonade\n\n"He manages to switch seamlessly between the late night vibes of Toronto, the tropical rhythms of Kingston, and bounce of Los Angeles to create a myriad of sonic offerings."',
        imageUrl: "/IMG_2979_1750199389614.PNG",
        instagramUrl: "https://www.instagram.com/ronniequest/",
        instagramHandle: "@ronniequest",
        twitterUrl: "#",
        soundcloudUrl: "https://open.spotify.com/artist/5MhvAwI8NgndVhni9PbYOb?si=Ru_qYaO8RO-jC3rzYjILvA"
      },
      {
        name: "Isaiah Bradshaw",
        role: "",
        bio: "Isaiah Bradshaw is a genre-blending artist whose smooth flows and raw lyricism are matched by a deep musicality shaped across generations. With a sound rooted in 90s and 2000s Hip-Hop and R&B, infused with the warmth of jazz and soul, Isaiah creates music that feels both nostalgic and refreshingly modern. Raised in the San Fernando Valley, his earliest influences came from the records played around the house, from his parents' hip-hop favorites to the timeless classics introduced by his grandparents. While he's also a skilled producer known for his signature sample chops, Isaiah's true foundation lies in storytelling and self-expression. Driven by a lifelong need to create, he crafts songs that resonate across eras, cultures, and emotions.",
        imageUrl: "/DSC_2113 2_1750474127673.JPG",
        instagramUrl: "https://www.instagram.com/isaiahbradshaw42/",
        instagramHandle: "@isaiahbradshaw42",
        twitterUrl: "#",
        soundcloudUrl: "https://open.spotify.com/artist/0cXN6IO8BbkBw9BBFh1YIw?si=_rr6qIifQfKorwsrKL6u9A"
      },
      {
        name: "Natty Clxssic",
        role: "",
        bio: "Nathaniel Harris (aka Natty Clxssic) is a Los Angeles-based producer, composer, and keyboardist whose sound lives at the intersection of R&B, hip hop, cinematic scoring, afrobeat, and beyond. With over 20 years of musical experience\u2014ranging from performing as a concert pianist with professional orchestras to crafting beats in the studio\u2014Natty Clxssic brings both classical training and creative versatility to every project.\n\nHis music blends organic and synthesized textures to form rich, immersive soundscapes marked by an instinctive sense of harmony and melody. Whether he's scoring films, producing for rising artists, or composing original jingles for media platforms, Nathaniel approaches each composition with precision, emotion, and originality.",
        imageUrl: "/natty-clxssic-studio.jpg",
        instagramUrl: "https://www.instagram.com/nathanielharrismusic/",
        instagramHandle: "@nathanielharrismusic",
        twitterUrl: "#",
        soundcloudUrl: "https://open.spotify.com/artist/7pat8iIVODW5NapgHcpNva"
      },
      {
        name: "Colocho",
        role: "",
        bio: "'Colocho', a Guatemalan and South Sudanese American, hailing from Silver Spring, Maryland; a cultural epicenter a street away from Washington D.C. Taking inspiration from 'alabanzas', gospel music from Latin American, Jazz & Hip Hop from D.Cs chocolate city, and African diaspora music, such as dancehall, afrobeat, and reggaeton. The visionary collides these musical virtues to build cross cultural bridges throughout the capital region of  DC, Maryland, and Virginia. Making impact for next generation through his sonics, melodies & art, he wills this vision forward by creating dialogue on issues regarding classism, colorism, & culture, with the hopes of creating consensus in our shared human experience.",
        imageUrl: "/IMG_1283_1751851934510.jpeg",
        instagramUrl: "https://www.instagram.com/_colocho/",
        instagramHandle: "@_colocho",
        twitterUrl: "#",
        soundcloudUrl: "https://open.spotify.com/artist/2VeS7YVgy4AIxQakPwe9Ff"
      },
      {
        name: "NoBryant",
        role: "",
        bio: "Kobe is a multidisciplinary creative and storyteller whose work bridges culture, community, and connection. Drawing inspiration from music, film, fashion, and the spaces where people come alive, he creates with an eye for authenticity and impact. As the founder of The Third Place, Kobe documents stories that celebrate identity and belonging, blending documentary, party culture, and human narrative into vibrant, cinematic experiences. With a passion for capturing what makes people and places unique, he brings a thoughtful, collaborative energy to every project he's part of.",
        imageUrl: "/IMG_7359_2_1752639999752.JPG",
        instagramUrl: "https://www.instagram.com/nobryant/?hl=en",
        instagramHandle: "@nobryant",
        twitterUrl: "#",
        soundcloudUrl: "#"
      }
    ];
    defaultArtists.forEach((artist) => {
      const id = this.currentArtistId++;
      const artistWithId = {
        ...artist,
        id,
        imageUrl: artist.imageUrl || null,
        instagramUrl: artist.instagramUrl || null,
        instagramHandle: artist.instagramHandle || null,
        twitterUrl: artist.twitterUrl || null,
        soundcloudUrl: artist.soundcloudUrl || null
      };
      this.artists.set(id, artistWithId);
    });
    const defaultSongs = [
      {
        title: "Coffee In The Hills",
        artistId: 1,
        duration: "3:42",
        spotifyUrl: "https://open.spotify.com/track/5Q8djOrD4GZH0krZSHcKaJ?si=N9ZKv6pwRBmDkpk4y0qkiw",
        artworkUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        youtubeUrl: "https://youtu.be/eUr5pWT3LPU"
      },
      {
        title: "Ronnie On The Weekend/Who's Fault",
        artistId: 1,
        duration: "3:45",
        spotifyUrl: null,
        artworkUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        youtubeUrl: "https://www.youtube.com/watch?v=w65xitpKUjk"
      },
      {
        title: "Heavy Handed",
        artistId: 2,
        duration: "3:15",
        spotifyUrl: "https://open.spotify.com/artist/0cXN6IO8BbkBw9BBFh1YIw",
        artworkUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
        youtubeUrl: "https://www.youtube.com/watch?v=C5vvv80Rn-k"
      },
      {
        title: "Cut Loose",
        artistId: 2,
        duration: "4:12",
        spotifyUrl: "https://open.spotify.com/artist/0cXN6IO8BbkBw9BBFh1YIw",
        artworkUrl: "https://img.youtube.com/vi/la4AV88zpLw/maxresdefault.jpg",
        youtubeUrl: "https://www.youtube.com/watch?v=la4AV88zpLw&list=RDla4AV88zpLw&start_radio=1&ab_channel=IsaiahBradshaw"
      },
      {
        title: "Natty Clxssic Spotify Playlist",
        artistId: 3,
        duration: "Playlist",
        spotifyUrl: "https://open.spotify.com/playlist/3YQJ5n0WWufygNc2zq8It6?si=XDDK8VZAQMikc6h9FCc_-w&pi=P4lO5AenRXqr_",
        artworkUrl: "/natty-playlist-rotated.jpg",
        youtubeUrl: null
      },
      {
        title: "Chemphe",
        artistId: 4,
        duration: "3:20",
        spotifyUrl: "https://open.spotify.com/artist/2VeS7YVgy4AIxQakPwe9Ff",
        artworkUrl: "https://img.youtube.com/vi/cql-b95kvpk/maxresdefault.jpg",
        youtubeUrl: "https://www.youtube.com/watch?v=cql-b95kvpk&list=RDcql-b95kvpk&start_radio=1&ab_channel=Colocho"
      }
    ];
    defaultSongs.forEach((song) => {
      const id = this.currentSongId++;
      const songWithId = {
        id,
        title: song.title,
        artistId: song.artistId,
        duration: song.duration,
        spotifyUrl: song.spotifyUrl,
        artworkUrl: song.artworkUrl || null,
        youtubeUrl: song.youtubeUrl || null
      };
      this.songs.set(id, songWithId);
    });
    const defaultBeats = [
      {
        title: "Trap Nation",
        producerId: 1,
        bpm: 140,
        key: "C Minor",
        previewUrl: "/audio/trap-nation-preview.mp3",
        price: "29.99",
        isExclusive: false
      },
      {
        title: "R&B Soul",
        producerId: 2,
        bpm: 85,
        key: "D Major",
        previewUrl: "/audio/rnb-soul-preview.mp3",
        price: "34.99",
        isExclusive: false
      },
      {
        title: "Hip Hop Bangers",
        producerId: 3,
        bpm: 120,
        key: "G Minor",
        previewUrl: "/audio/hiphop-bangers-preview.mp3",
        price: "39.99",
        isExclusive: true
      },
      {
        title: "Chill Vibes",
        producerId: 1,
        bpm: 95,
        key: "A Minor",
        previewUrl: "/audio/chill-vibes-preview.mp3",
        price: "24.99",
        isExclusive: false
      }
    ];
    defaultBeats.forEach((beat) => {
      const id = this.currentBeatId++;
      const beatWithId = {
        ...beat,
        id,
        previewUrl: beat.previewUrl || null,
        price: beat.price || null,
        isExclusive: beat.isExclusive ?? null
      };
      this.beats.set(id, beatWithId);
    });
    const defaultPlans = [
      {
        name: "Basic",
        price: "5.69",
        description: "Perfect for getting started",
        features: ["10 beat downloads/month", "Standard quality (MP3)", "Basic license included"],
        isPopular: false
      },
      {
        name: "Pro",
        price: "19.99",
        description: "For serious creators",
        features: ["50 beat downloads/month", "High quality (WAV + MP3)", "Premium license included", "Stems available"],
        isPopular: true
      },
      {
        name: "Premium",
        price: "39.99",
        description: "Unlimited access",
        features: ["Unlimited downloads", "All formats (WAV, MP3, MIDI)", "Exclusive beats", "Custom requests"],
        isPopular: false
      }
    ];
    defaultPlans.forEach((plan) => {
      const id = this.currentPlanId++;
      const planWithId = {
        ...plan,
        id,
        isPopular: plan.isPopular ?? null
      };
      this.subscriptionPlans.set(id, planWithId);
    });
  }
  async getArtists() {
    return Array.from(this.artists.values());
  }
  async getArtist(id) {
    return this.artists.get(id);
  }
  async createArtist(insertArtist) {
    const id = this.currentArtistId++;
    const artist = {
      ...insertArtist,
      id,
      imageUrl: insertArtist.imageUrl || null,
      instagramUrl: insertArtist.instagramUrl || null,
      twitterUrl: insertArtist.twitterUrl || null,
      soundcloudUrl: insertArtist.soundcloudUrl || null
    };
    this.artists.set(id, artist);
    return artist;
  }
  async updateArtist(id, updateData) {
    const existing = this.artists.get(id);
    if (!existing) return void 0;
    const updated = { ...existing, ...updateData };
    this.artists.set(id, updated);
    return updated;
  }
  async getSongs() {
    return Array.from(this.songs.values());
  }
  async getSongsByArtist(artistId) {
    return Array.from(this.songs.values()).filter((song) => song.artistId === artistId);
  }
  async createSong(insertSong) {
    const id = this.currentSongId++;
    const song = {
      id,
      title: insertSong.title,
      artistId: insertSong.artistId,
      duration: insertSong.duration,
      spotifyUrl: insertSong.spotifyUrl,
      artworkUrl: insertSong.artworkUrl || null,
      youtubeUrl: insertSong.youtubeUrl || null
    };
    this.songs.set(id, song);
    return song;
  }
  async getBeats() {
    return Array.from(this.beats.values());
  }
  async getFeaturedBeats() {
    return Array.from(this.beats.values()).slice(0, 4);
  }
  async getBeatsByProducer(producerId) {
    return Array.from(this.beats.values()).filter((beat) => beat.producerId === producerId);
  }
  async createBeat(insertBeat) {
    const id = this.currentBeatId++;
    const beat = {
      ...insertBeat,
      id,
      previewUrl: insertBeat.previewUrl || null,
      price: insertBeat.price || null,
      isExclusive: insertBeat.isExclusive ?? null
    };
    this.beats.set(id, beat);
    return beat;
  }
  async getSubscriptionPlans() {
    return Array.from(this.subscriptionPlans.values());
  }
  async createSubscriptionPlan(insertPlan) {
    const id = this.currentPlanId++;
    const plan = {
      ...insertPlan,
      id,
      isPopular: insertPlan.isPopular ?? null
    };
    this.subscriptionPlans.set(id, plan);
    return plan;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { pgTable, text, serial, integer, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var artists = pgTable("artists", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio").notNull(),
  imageUrl: text("image_url"),
  instagramUrl: text("instagram_url"),
  instagramHandle: text("instagram_handle"),
  twitterUrl: text("twitter_url"),
  soundcloudUrl: text("soundcloud_url")
});
var songs = pgTable("songs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  artistId: integer("artist_id").notNull(),
  duration: text("duration").notNull(),
  spotifyUrl: text("spotify_url").notNull(),
  artworkUrl: text("artwork_url"),
  youtubeUrl: text("youtube_url")
});
var beats = pgTable("beats", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  producerId: integer("producer_id").notNull(),
  bpm: integer("bpm").notNull(),
  key: text("key").notNull(),
  previewUrl: text("preview_url"),
  price: decimal("price"),
  isExclusive: boolean("is_exclusive").default(false)
});
var subscriptionPlans = pgTable("subscription_plans", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: decimal("price").notNull(),
  description: text("description").notNull(),
  features: text("features").array().notNull(),
  isPopular: boolean("is_popular").default(false)
});
var insertArtistSchema = createInsertSchema(artists).omit({
  id: true
});
var insertSongSchema = createInsertSchema(songs).omit({
  id: true
});
var insertBeatSchema = createInsertSchema(beats).omit({
  id: true
});
var insertSubscriptionPlanSchema = createInsertSchema(subscriptionPlans).omit({
  id: true
});

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/artists", async (_req, res) => {
    try {
      const artists2 = await storage.getArtists();
      res.json(artists2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch artists" });
    }
  });
  app2.get("/api/artists/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid artist ID" });
      }
      const artist = await storage.getArtist(id);
      if (!artist) {
        return res.status(404).json({ message: "Artist not found" });
      }
      res.json(artist);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch artist" });
    }
  });
  app2.post("/api/artists", async (req, res) => {
    try {
      const result = insertArtistSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid artist data", errors: result.error.errors });
      }
      const artist = await storage.createArtist(result.data);
      res.status(201).json(artist);
    } catch (error) {
      res.status(500).json({ message: "Failed to create artist" });
    }
  });
  app2.put("/api/artists/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid artist ID" });
      }
      const result = insertArtistSchema.partial().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid artist data", errors: result.error.errors });
      }
      const artist = await storage.updateArtist(id, result.data);
      if (!artist) {
        return res.status(404).json({ message: "Artist not found" });
      }
      res.json(artist);
    } catch (error) {
      res.status(500).json({ message: "Failed to update artist" });
    }
  });
  app2.get("/api/songs", async (_req, res) => {
    try {
      const songs2 = await storage.getSongs();
      res.json(songs2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch songs" });
    }
  });
  app2.get("/api/artists/:artistId/songs", async (req, res) => {
    try {
      const artistId = parseInt(req.params.artistId);
      if (isNaN(artistId)) {
        return res.status(400).json({ message: "Invalid artist ID" });
      }
      const songs2 = await storage.getSongsByArtist(artistId);
      res.json(songs2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch songs" });
    }
  });
  app2.post("/api/songs", async (req, res) => {
    try {
      const result = insertSongSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid song data", errors: result.error.errors });
      }
      const song = await storage.createSong(result.data);
      res.status(201).json(song);
    } catch (error) {
      res.status(500).json({ message: "Failed to create song" });
    }
  });
  app2.get("/api/beats", async (_req, res) => {
    try {
      const beats2 = await storage.getBeats();
      res.json(beats2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch beats" });
    }
  });
  app2.get("/api/beats/featured", async (_req, res) => {
    try {
      const beats2 = await storage.getFeaturedBeats();
      res.json(beats2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured beats" });
    }
  });
  app2.get("/api/producers/:producerId/beats", async (req, res) => {
    try {
      const producerId = parseInt(req.params.producerId);
      if (isNaN(producerId)) {
        return res.status(400).json({ message: "Invalid producer ID" });
      }
      const beats2 = await storage.getBeatsByProducer(producerId);
      res.json(beats2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch beats" });
    }
  });
  app2.post("/api/beats", async (req, res) => {
    try {
      const result = insertBeatSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid beat data", errors: result.error.errors });
      }
      const beat = await storage.createBeat(result.data);
      res.status(201).json(beat);
    } catch (error) {
      res.status(500).json({ message: "Failed to create beat" });
    }
  });
  app2.get("/api/subscription-plans", async (_req, res) => {
    try {
      const plans = await storage.getSubscriptionPlans();
      res.json(plans);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscription plans" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  base: "chnl301-studio",
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = process.env.PORT || 5e3;
  const host = process.env.HOST || "127.0.0.1";
  server.listen(
    {
      port: Number(port),
      host
    },
    () => {
      log(`\u2705 Server running at http://${host}:${port}`);
    }
  );
})();
