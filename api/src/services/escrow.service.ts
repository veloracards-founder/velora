/**
 * Mock ICICI Escrow API Integration
 */
export async function initiateEscrow(userId: string, amount: number, propertyId: string) {
  await new Promise(resolve => setTimeout(resolve, 1200));

  if (amount < 10000) {
    throw new Error('Minimum investment amount is ₹10,000 for Quick-Buy');
  }

  // Generate a mock virtual account number
  const virtualAccount = `ICICIGRAV${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    success: true,
    message: 'Escrow account initiated successfully',
    transactionId: `TXN${Date.now()}`,
    escrowDetails: {
      bank: 'ICICI Bank',
      accountName: 'GravityReal Escrow',
      virtualAccountNumber: virtualAccount,
      ifsc: 'ICIC0000001',
      amountRequired: amount,
      status: 'PENDING_FUNDING'
    }
  };
}
