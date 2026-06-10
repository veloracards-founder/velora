import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'database.json');

// Helper to read JSON database
function readDB() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database:', err);
    return { users: {}, properties: {}, transactionLedger: [], sellOffers: [], auditLogs: [], escrowQueue: [] };
  }
}

// Helper to write JSON database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing database:', err);
  }
}

// Unified Audit Logging Helper
function logEvent(userId: string, event: string, details: string, device: string = "Brave macOS") {
  const db = readDB();
  db.auditLogs = db.auditLogs || [];
  db.auditLogs.unshift({
    timestamp: Date.now(),
    userId,
    event,
    details,
    device
  });
  writeDB(db);
}

// ----------------------------------------------------
// Health check
// ----------------------------------------------------
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: Date.now() });
});

// ----------------------------------------------------
// Users Routes
// ----------------------------------------------------
app.get('/api/users/:id', (req, res) => {
  const db = readDB();
  const user = db.users[req.params.id];
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

app.post('/api/users/:id/kyc', (req, res) => {
  const { pan, aadhaar, faceMatchScore } = req.body;
  const db = readDB();
  let user = db.users[req.params.id];
  
  if (!user) {
    user = {
      id: req.params.id,
      name: 'Arpit Gupta',
      phone: '9999988888',
      email: 'investor@antigravity.io',
      profileType: 'RESIDENT',
      kyc: { status: 'PENDING' },
      bankDetails: { accountNumber: '', ifsc: '', status: 'UNVERIFIED' },
      walletPublicKey: 'AG4vY7GzK2xP9aTjQ8mN5vL3kS1wR4eE',
      investmentManagerId: 'MGR-007',
      walletBalance: 50000.00,
      sips: []
    };
  }

  const mockZkHash = '0x' + Math.random().toString(16).substring(2, 10) + 'kyc' + Math.random().toString(16).substring(2, 6);

  user.kyc = {
    status: 'APPROVED',
    digilockerHash: mockZkHash,
    pan: pan || 'ABCDE1234F',
    aadhaar: aadhaar || '123456789012',
    faceMatchScore: faceMatchScore || 0.98
  };

  user.bankDetails = {
    accountNumber: '999912345678',
    ifsc: 'ICIC0000001',
    status: 'VERIFIED'
  };

  db.users[req.params.id] = user;
  writeDB(db);
  
  logEvent(req.params.id, 'DigiLocker KYC Approved', `PAN: ${user.kyc.pan} | ZK-Identity: Whitelisted`);
  logEvent(req.params.id, 'Penny-Drop Bank Verification Completed', `Bank Acc: 999912345678 | IFSC: ICIC0000001`);
  
  res.json({ success: true, user });
});

// ----------------------------------------------------
// TDS Profile Toggle Endpoint
// ----------------------------------------------------
app.post('/api/users/:id/profile-type', (req, res) => {
  const { profileType } = req.body;
  const db = readDB();
  const user = db.users[req.params.id];

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  user.profileType = profileType || 'RESIDENT';
  db.users[req.params.id] = user;
  writeDB(db);

  logEvent(req.params.id, 'TDS Profile Type Switched', `Tax bracket modified to: ${user.profileType}`);

  res.json({ success: true, user });
});

// ----------------------------------------------------
// Systematic Investment Plan (SIP) Engine
// ----------------------------------------------------
app.post('/api/users/:id/sip', (req, res) => {
  const { basketId, amount, name } = req.body;
  const db = readDB();
  const user = db.users[req.params.id];

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (amount < 10000) {
    return res.status(400).json({ error: 'Minimum Systematic Investment Plan (SIP) amount is ₹10,000' });
  }

  user.sips = user.sips || [];
  
  // Check if SIP already exists for this basket
  const existingIdx = user.sips.findIndex((s: any) => s.basketId === basketId);
  
  const nextDate = new Date();
  nextDate.setMonth(nextDate.getMonth() + 1); // scheduled 1 month from now

  const newSip = {
    basketId,
    name: name || 'Thematic Basket',
    amount,
    frequency: 'Monthly',
    status: 'ACTIVE',
    nextDate: nextDate.getTime()
  };

  if (existingIdx !== -1) {
    user.sips[existingIdx] = newSip;
  } else {
    user.sips.push(newSip);
  }

  db.users[req.params.id] = user;
  writeDB(db);

  logEvent(req.params.id, 'Systematic Investment Plan Setup', `Configured Monthly SIP of ₹${amount.toLocaleString()} in ${name}`);

  res.json({ success: true, user });
});

// ----------------------------------------------------
// Properties Catalog & On-the-Fly updates
// ----------------------------------------------------
app.get('/api/properties', (req, res) => {
  const db = readDB();
  res.json(Object.values(db.properties));
});

app.get('/api/properties/:id', (req, res) => {
  const db = readDB();
  const property = db.properties[req.params.id];
  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }
  res.json(property);
});

// ----------------------------------------------------
// Admin Authentication Gate
// ----------------------------------------------------
app.post('/api/admin/login', (req, res) => {
  const { employeeId, pin, token2fa } = req.body;

  if (employeeId === 'ADM-789' && pin === '7890' && token2fa === '999999') {
    logEvent('admin', 'Admin Operator Authenticated', 'Secure administrative session initiated successfully');
    return res.json({ success: true, token: 'session_admin_active_tok' });
  } else {
    logEvent('admin', 'Admin Login Failed', `Failed attempt with Employee ID: ${employeeId || 'unknown'}`);
    return res.status(401).json({ error: 'Invalid Employee Credentials or 2FA Token' });
  }
});

// ----------------------------------------------------
// On-the-Fly Price & Yield Engine Updates
// ----------------------------------------------------
app.post('/api/admin/properties/update-price', (req, res) => {
  const { id, valuation, yieldRate, appreciation, occupancyStatus } = req.body;
  const db = readDB();
  const property = db.properties[id];

  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }

  // Record changes
  const prevVal = property.valuation;
  property.valuation = valuation || property.valuation;
  property.yield = yieldRate || property.yield;
  property.appreciation = appreciation || property.appreciation;
  property.occupancy = occupancyStatus || property.occupancy || '100% Occupied';

  // Recalculate index price trend for Recharts automatically (Mint price index = valuation / total supply)
  const newTokenPrice = Math.round(property.valuation / property.totalFractionsMinted);
  
  property.history = property.history || [];
  property.history.push({
    month: 'Jul',
    price: newTokenPrice
  });

  db.properties[id] = property;
  writeDB(db);

  logEvent('admin', 'On-the-Fly RWA Index Revaluation', `Property ID: ${id} | Prev: ₹${prevVal.toLocaleString()} | New: ₹${property.valuation.toLocaleString()}`);

  res.json({ success: true, property });
});

// ----------------------------------------------------
// Escrow Approvals & Clearances
// ----------------------------------------------------
app.get('/api/admin/escrows', (req, res) => {
  const db = readDB();
  res.json(db.escrowQueue || []);
});

app.post('/api/admin/escrow/clear', (req, res) => {
  const { txnId, status } = req.body; // status: APPROVED or REJECTED
  const db = readDB();

  db.escrowQueue = db.escrowQueue || [];
  const queueIdx = db.escrowQueue.findIndex((item: any) => item.txnId === txnId);

  if (queueIdx === -1) {
    return res.status(404).json({ error: 'Pending escrow txn not found' });
  }

  const escrowItem = db.escrowQueue[queueIdx];
  
  if (status === 'APPROVED') {
    // Add completed transaction to the ledger
    const propertyId = escrowItem.propertyName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const fractionCount = Math.floor(escrowItem.amount / 10);

    const newLedgerItem = {
      txnId: 'TXN' + Math.floor(10000000 + Math.random() * 90000000).toString(),
      userId: escrowItem.userId,
      propertyId,
      fractionCount,
      amount: escrowItem.amount,
      escrowStatus: 'COMPLETED',
      esignHash: '0x' + Math.random().toString(16).substring(2, 22),
      timestamp: Date.now()
    };

    db.transactionLedger.push(newLedgerItem);

    // Subtract from property available supply
    const property = db.properties[propertyId];
    if (property) {
      property.availableFractions = Math.max(0, property.availableFractions - fractionCount);
      db.properties[propertyId] = property;
    }

    logEvent('admin', 'ICICI Bank Escrow Cleared', `Released ₹${escrowItem.amount.toLocaleString()} subscription for User ${escrowItem.userId}`);
  } else {
    logEvent('admin', 'ICICI Bank Escrow Rejected', `Refunded subscription for User ${escrowItem.userId}`);
  }

  // Remove from approval queue
  db.escrowQueue.splice(queueIdx, 1);
  writeDB(db);

  res.json({ success: true, message: `Escrow queue item successfully marked as ${status}` });
});

// ----------------------------------------------------
// Compliance-Embedded Escrow Checkout
// ----------------------------------------------------
app.post('/api/escrow/initiate', (req, res) => {
  const { userId, amount, propertyId, esignHash } = req.body;
  const db = readDB();

  const user = db.users[userId];
  const property = db.properties[propertyId];

  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  if (amount < property.minInvestment) {
    return res.status(400).json({ error: `Minimum investment is ₹${property.minInvestment.toLocaleString()}` });
  }

  // Compliance Rule 1: Velocity-AML Limit (1-Hour Window: ₹10,000)
  const oneHourAgo = Date.now() - 3600 * 1000;
  const recentTxns = db.transactionLedger.filter(
    (t: any) => t.userId === userId && t.timestamp > oneHourAgo && t.escrowStatus !== 'REFUNDED'
  );
  const totalRecentAmount = recentTxns.reduce((sum: number, t: any) => sum + t.amount, 0);

  if (totalRecentAmount + amount > 10000) {
    return res.status(400).json({
      error: 'Velocity-AML: rolling 1-hour window transfer ceiling (₹10,000) exceeded.',
      code: '0x1774',
      details: {
        limit: 10000,
        currentRollingSum: totalRecentAmount,
        requestedAmount: amount,
        availableLimit: 10000 - totalRecentAmount
      }
    });
  }

  // Compliance Rule 2: FATF Travel Rule (Transfers > ₹50,000 require KYC Hash)
  if (amount > 50000) {
    if (!user.kyc || user.kyc.status !== 'APPROVED' || !user.kyc.digilockerHash) {
      return res.status(400).json({
        error: 'FATF Travel Rule: KYC ZK-Hash Missing or Stale for transactions above ₹50,000.',
        code: '0x1775'
      });
    }
  }

  // Deduct wallet balance
  if (user.walletBalance < amount) {
    return res.status(400).json({ error: 'Insufficient funds in wallet' });
  }

  user.walletBalance -= amount;

  // Add item directly to the ICICI Escrow approval queue
  db.escrowQueue = db.escrowQueue || [];
  const txnId = 'TXN_ESC_' + Math.floor(100000 + Math.random() * 900000).toString();
  
  db.escrowQueue.push({
    txnId,
    userId,
    propertyName: property.name,
    amount,
    status: 'PENDING_APPROVAL',
    timestamp: Date.now()
  });

  db.users[userId] = user;
  writeDB(db);

  logEvent(userId, 'Escrow Subscription Locked', `Locked ₹${amount.toLocaleString()} for ${property.name}. Awaiting regulatory clearance.`);

  res.json({
    success: true,
    message: 'Subscription logged in escrow. Awaiting admin clearance.',
    walletBalance: user.walletBalance
  });
});

// ----------------------------------------------------
// Secondary Resale Routes
// ----------------------------------------------------
app.get('/api/secondary/offers', (req, res) => {
  const db = readDB();
  res.json(db.sellOffers || []);
});

app.post('/api/secondary/sell', (req, res) => {
  const { userId, propertyId, fractions, pricePerFraction } = req.body;
  const db = readDB();

  const ownedFractions = db.transactionLedger
    .filter((t: any) => t.userId === userId && t.propertyId === propertyId)
    .reduce((sum: number, t: any) => sum + t.fractionCount, 0);

  const activeSellFractions = db.sellOffers
    .filter((o: any) => o.userId === userId && o.propertyId === propertyId && o.status === 'OPEN')
    .reduce((sum: number, o: any) => sum + o.fractions, 0);

  if (ownedFractions - activeSellFractions < fractions) {
    return res.status(400).json({ error: 'Insufficient owned fractions to sell' });
  }

  const offerId = 'OFFER' + Math.floor(100000 + Math.random() * 900000).toString();
  const newOffer = {
    offerId,
    userId,
    propertyId,
    fractions,
    pricePerFraction,
    totalValue: fractions * pricePerFraction,
    status: 'OPEN',
    timestamp: Date.now()
  };

  db.sellOffers = db.sellOffers || [];
  db.sellOffers.push(newOffer);
  writeDB(db);

  logEvent(userId, 'Secondary Resale Offer Posted', `Listed ${fractions.toLocaleString()} fractions of ${propertyId} on TradeX at ₹${pricePerFraction}/frac`);

  res.json({ success: true, message: 'Sell offer listed on TradeX', offer: newOffer });
});

app.post('/api/secondary/match/:offerId', (req, res) => {
  const db = readDB();
  db.sellOffers = db.sellOffers || [];
  const offerIndex = db.sellOffers.findIndex((o: any) => o.offerId === req.params.offerId && o.status === 'OPEN');
  
  if (offerIndex === -1) {
    return res.status(404).json({ error: 'Open sell offer not found' });
  }

  const offer = db.sellOffers[offerIndex];
  offer.status = 'SETTLED';
  
  const seller = db.users[offer.userId];
  if (seller) {
    seller.walletBalance += offer.totalValue;
    db.users[offer.userId] = seller;
  }

  db.transactionLedger.push({
    txnId: 'TXN_XFER_' + Math.floor(10000000 + Math.random() * 90000000).toString(),
    userId: offer.userId,
    propertyId: offer.propertyId,
    fractionCount: -offer.fractions,
    amount: -offer.totalValue,
    escrowStatus: 'COMPLETED',
    esignHash: 'TRADEX_RESALE_DEBIT',
    timestamp: Date.now()
  });

  db.transactionLedger.push({
    txnId: 'TXN_BUY_' + Math.floor(10000000 + Math.random() * 90000000).toString(),
    userId: 'user_market_maker',
    propertyId: offer.propertyId,
    fractionCount: offer.fractions,
    amount: offer.totalValue,
    escrowStatus: 'COMPLETED',
    esignHash: 'TRADEX_RESALE_CREDIT',
    timestamp: Date.now()
  });

  db.sellOffers[offerIndex] = offer;
  writeDB(db);

  logEvent(offer.userId, 'TradeX Exit Settled (T+2)', `Sold ${offer.fractions.toLocaleString()} shares. Settled ₹${offer.totalValue.toLocaleString()} to wallet.`);

  res.json({ success: true, message: 'Trade matching settled successfully!', offer });
});

// ----------------------------------------------------
// Admin Logs & Analytics Board
// ----------------------------------------------------
app.get('/api/admin/audit-logs', (req, res) => {
  const { query, userId } = req.query;
  const db = readDB();
  let logs = db.auditLogs || [];

  if (userId) {
    logs = logs.filter((log: any) => log.userId === userId);
  }

  if (query) {
    const q = (query as string).toLowerCase();
    logs = logs.filter((log: any) => 
      log.event.toLowerCase().includes(q) || 
      log.details.toLowerCase().includes(q)
    );
  }

  res.json(logs);
});

app.get('/api/admin/analytics', (req, res) => {
  const db = readDB();
  const totalUsers = Object.keys(db.users).length;
  const totalKycWhitelisted = Object.values(db.users).filter((u: any) => u.kyc?.status === 'APPROVED').length;
  
  // Calculate active users (simulate dynamic metric based on recent logs)
  const activeLogins = Math.max(1, db.auditLogs ? db.auditLogs.filter((log: any) => log.event === 'OTP Login Initiated').length : 1);
  
  const totalDeposits = db.transactionLedger
    .filter((t: any) => t.amount > 0 && t.esignHash !== 'PAYOUT_TDS_10PCT' && t.esignHash !== 'PAYOUT_TDS_20PCT')
    .reduce((sum: number, t: any) => sum + t.amount, 0);

  res.json({
    activeLogins,
    totalUsers,
    totalKycWhitelisted,
    totalDeposits,
    pendingEscrows: db.escrowQueue ? db.escrowQueue.length : 0
  });
});

app.listen(PORT, () => {
  console.log(`GravityReal API running on http://localhost:${PORT}`);
});
