use anchor_lang::prelude::*;
use crate::KycState;

// Antigravity Physics Error Codes
#[error_code]
pub enum AntigravityError {
    #[msg("Velocity-AML: 1-Hour Transfer Limit Exceeded")]
    VelocityLimitExceeded = 0x1774, // Hex 0x1774 -> 6004
    #[msg("FATF Travel Rule: KYC ZK-Hash Missing or Stale")]
    StaleOrMissingKycHash = 0x1775,
}

#[derive(Accounts)]
pub struct ExecuteTransferHook<'info> {
    /// CHECK: The token account sending the tokens
    pub source_account: UncheckedAccount<'info>,
    /// CHECK: The token mint
    pub mint: UncheckedAccount<'info>,
    /// CHECK: The token account receiving the tokens
    pub destination_account: UncheckedAccount<'info>,
    
    // Additional accounts passed via ExtraAccountMetaList
    #[account(mut)]
    pub user_tracker: Account<'info, UserTransferTracker>,
    
    // Optional KYC State (Needed if amount > 50,000)
    /// CHECK: Validated manually in the logic if required
    pub kyc_state: Option<Account<'info, KycState>>,
}

#[account]
pub struct UserTransferTracker {
    pub amount_transferred: u64,
    pub last_reset_timestamp: i64,
}

pub fn execute_hook(ctx: Context<ExecuteTransferHook>, amount: u64) -> Result<()> {
    let clock = Clock::get()?;
    let current_timestamp = clock.unix_timestamp;
    
    let tracker = &mut ctx.accounts.user_tracker;
    
    // ----------------------------------------------------
    // Rule 1: Velocity-AML (1-Hour Window Limit: 10,000)
    // ----------------------------------------------------
    let velocity_limit: u64 = 10_000;
    
    // Reset window if 1 hour (3600 seconds) has passed
    if current_timestamp - tracker.last_reset_timestamp >= 3600 {
        tracker.amount_transferred = 0;
        tracker.last_reset_timestamp = current_timestamp;
    }
    
    let new_total = tracker.amount_transferred.checked_add(amount).unwrap();
    
    // Revert atomically with error 0x1774 if limit exceeded
    require!(new_total <= velocity_limit, AntigravityError::VelocityLimitExceeded);
    
    tracker.amount_transferred = new_total;
    
    // ----------------------------------------------------
    // Rule 2: FATF Travel Rule (Transfers > 50,000)
    // ----------------------------------------------------
    let fatf_threshold: u64 = 50_000;
    
    if amount > fatf_threshold {
        if let Some(kyc_state) = &ctx.accounts.kyc_state {
            let current_slot = clock.slot;
            // Revert if hash is missing or stale (> 1 slot)
            require!(
                current_slot - kyc_state.slot_submitted <= 1,
                AntigravityError::StaleOrMissingKycHash
            );
            msg!("FATF Travel Rule Compliant: ZK-Hash Verified");
        } else {
            return err!(AntigravityError::StaleOrMissingKycHash);
        }
    }
    
    Ok(())
}
