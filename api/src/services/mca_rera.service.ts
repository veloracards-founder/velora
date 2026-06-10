/**
 * Mock MCA (Ministry of Corporate Affairs) SPV Verification
 */
export async function verifySPV(cin: string) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  if (!cin || cin.length < 10) {
    throw new Error('Invalid Corporate Identification Number (CIN)');
  }

  return {
    verified: true,
    cin,
    companyName: 'GravityReal SPV 101 Pvt Ltd',
    status: 'Active',
    incorporationDate: '2023-05-10'
  };
}

/**
 * Mock RERA (Real Estate Regulatory Authority) Verification
 */
export async function verifyRERAProject(reraId: string) {
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (!reraId) {
    throw new Error('Invalid RERA ID');
  }

  return {
    verified: true,
    reraId,
    projectName: 'Skyline Antigravity Towers',
    developer: 'Prestige Group',
    status: 'Approved',
    validUntil: '2028-12-31'
  };
}
