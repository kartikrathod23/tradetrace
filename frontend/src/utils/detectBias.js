function detectBias(currentTrade, previousTrades) {
  if (previousTrades.length === 0) return "Not Enough Data";

  const prevTrade = previousTrades[0]; // most recent trade
  const prevDate = new Date(prevTrade.date);
  const currDate = new Date(currentTrade.date);
  const minutesDiff = (currDate - prevDate) / (1000 * 60);

  const sameStock = prevTrade.symbol === currentTrade.symbol;

  // Overtrading
  if (minutesDiff < 30 && !currentTrade.reason) {
    return "Overtrading";
  }

  // Loss Aversion
  if (
    sameStock &&
    prevTrade.pnl < 0 &&
    prevTrade.type === "BUY" &&
    currentTrade.type === "SELL" &&
    currentTrade.quantity < prevTrade.quantity
  ) {
    return "Loss Aversion";
  }

  // Revenge Trading
  if (
    prevTrade.pnl < 0 &&
    minutesDiff < 5 &&
    currentTrade.quantity > prevTrade.quantity
  ) {
    return "Revenge Trading";
  }

  // FOMO (Simple simulation: reason contains "trend" or quantity is unusually high)
  if (
    currentTrade.reason?.toLowerCase().includes("trend") ||
    currentTrade.quantity > prevTrade.quantity * 2
  ) {
    return "FOMO";
  }

  // Regret Aversion
  if (
    sameStock &&
    prevTrade.type === currentTrade.type &&
    Math.abs(currentTrade.price - prevTrade.price) > 5 &&
    currentTrade.quantity < prevTrade.quantity
  ) {
    return "Regret Aversion";
  }

  return null;
}

export default detectBias;