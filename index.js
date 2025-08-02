import express from 'express';
import { connectDB } from './connect.js';
import urlRoute from './routes/url.route.js'; 
import URL from './models/url.model.js';
const app = express();
const PORT=8000;

connectDB('mongodb+srv://sahusamriddhi5:samSahu123@cluster0.orhx7.mongodb.net/')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

    app.use(express.json());
app.use("/url",urlRoute);
app.get("/test", async (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Test Page</title>
      </head>
      <body>
        <h1>Test Page</h1>
        <p>This is a test page to verify the server is running.</p>
      </body>
    </html>
  `);
});
app.get("/", (req, res) => {
  res.send("Server is running! Visit /test to check the HTML page.");
});

app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  try {
    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: {
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!entry) {
      return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectedUrl);
  } catch (err) {
    console.error('Error while redirecting:', err);
    res.status(500).send("Internal Server Error");
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});