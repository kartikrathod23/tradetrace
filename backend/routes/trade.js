import express from 'express';
import Trade from '../models/Trade.js'; // Assuming you have a Trade model defined
import moment from "moment";

const router = express.Router();

router.post('/upload', async (req, res) => {
    try {
        const trade = new Trade(req.body);
        await trade.save();
        res.status(201).json(trade);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/get', async (req, res) => {
    const trades = await Trade.find();
    res.json(trades);
});

router.get('/stats', async (req, res) => {
    try {
        const allTrades = await Trade.find();

        const now = new Date();
        const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
        const startOfPrevWeek = new Date(startOfWeek);
        startOfPrevWeek.setDate(startOfPrevWeek.getDate() - 7);

        // Filter trades by week
        const tradesThisWeek = allTrades.filter(
            (t) => new Date(t.createdAt) >= startOfWeek
        );

        const tradesLastWeek = allTrades.filter(
            (t) => new Date(t.createdAt) >= startOfPrevWeek && new Date(t.createdAt) < startOfWeek
        );

        // Calculate weekly P&L
        const weeklyPL = tradesThisWeek.reduce((acc, t) => acc + (t.pnl || 0), 0);
        const lastWeekPL = tradesLastWeek.reduce((acc, t) => acc + (t.pnl || 0), 0);

        // Biases detected this week
        const biasesThisWeek = tradesThisWeek.filter(t => t.bias).map(t => t.bias);
        const uniqueBiasesThisWeek = [...new Set(biasesThisWeek)];

        const biasesLastMonth = allTrades.filter(t => {
            const created = new Date(t.createdAt);
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
            return created >= oneMonthAgo && t.bias;
        });

        const biasCountLastMonth = biasesLastMonth.length;

        res.json({
            tradesThisWeek: tradesThisWeek.length,
            tradesLastWeek: tradesLastWeek.length,
            weeklyPL,
            lastWeekPL,
            biasesCount: uniqueBiasesThisWeek.length,
            biasCountLastMonth,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.get('/bias-distribution', async (req, res) => {
  try {
    const trades = await Trade.find();

    const biasCounts = {};

    for (const trade of trades) {
      const bias = trade.bias || "Other";
      if(bias === "Not Enough Data") continue; // Skip if no bias detected
      biasCounts[bias] = (biasCounts[bias] || 0) + 1;
    }

    res.json(biasCounts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bias distribution" });
  }
});

router.get("/weekly-pl", async (req, res) => {
  try {
    const trades = await Trade.find();

    const result = {
      actual: [0, 0, 0, 0, 0, 0, 0], // Mon to Sun
      // biasFree: [0, 0, 0, 0, 0, 0, 0], // Optional
    };

    for (const trade of trades) {
      const dayIndex = moment(trade.date, "YYYY-MM-DD").isoWeekday() - 1; // 0 = Mon, 6 = Sun
      if (dayIndex >= 0 && dayIndex < 7) {
        result.actual[dayIndex] += trade.pnl;
        // Optional logic for bias-free P&L
        // if (trade.bias === "") result.biasFree[dayIndex] += trade.pnl;
      }
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to calculate weekly P&L" });
  }
});

router.get('/recent', async (req, res) => {
  try {
    const recentTrades = await Trade.find()
      .sort({ createdAt: -1 })
      .limit(5); // Return up to 5 most recent trades

    res.json(recentTrades);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch recent trades" });
  }
});



export default router;