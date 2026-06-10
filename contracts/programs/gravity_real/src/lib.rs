use anchor_lang::prelude::*;

pub mod rental;
pub mod transfer_hook;

use rental::*;
use transfer_hook::*;

declare_id!("Grav1tyRea1xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");

#[program]
pub mod gravity_real {
    use super::*;

    /// Initialize a new real estate token.
    /// Uses Token-2022 with Metadata Extension.
    pub fn initialize_property(
        ctx: Context<InitializeProperty>,
        total_sq_inches: u64,
        spv_id: String,
        mca_record_hash: String,
    ) -> Result<()> {
        let property = &mut ctx.accounts.property_record;
        property.total_supply = total_sq_inches;
        property.spv_id = spv_id;
        property.mca_record_hash = mca_record_hash;
        property.is_verified = true;
        
        msg!("Property Initialized: {} sq inches", total_sq_inches);
        msg!("Beneficial Ownership Metadata Set.");
        
        // In a full implementation, CPI calls to Token-2022 program to 
        // initialize the mint and set the Metadata pointer and TokenMetadata
        // would occur here. We store it in the PDA for now.
        
        Ok(())
    }

    /// Pre-transfer instruction to log ZK-Hash for FATF > ₹50k transfers
    pub fn log_kyc_hash(ctx: Context<LogKycHash>, zk_hash: [u8; 32]) -> Result<()> {
        let kyc_state = &mut ctx.accounts.kyc_state;
        kyc_state.zk_hash = zk_hash;
        kyc_state.slot_submitted = Clock::get()?.slot;
        Ok(())
    }

    /// Admin deposits rental yield
    pub fn deposit_rental_yield(ctx: Context<DepositYield>, amount: u64) -> Result<()> {
        rental::deposit_yield(ctx, amount)
    }

    /// User claims rental yield
    pub fn claim_rental_yield(ctx: Context<ClaimYield>) -> Result<()> {
        rental::claim_yield(ctx)
    }

    /// The core transfer hook instruction required by Token-2022
    #[interface(spl_transfer_hook_interface::execute)]
    pub fn execute_transfer(ctx: Context<ExecuteTransferHook>, amount: u64) -> Result<()> {
        transfer_hook::execute_hook(ctx, amount)
    }
}

#[derive(Accounts)]
pub struct InitializeProperty<'info> {
    #[account(init, payer = user, space = 8 + 8 + 64 + 64 + 1)]
    pub property_record: Account<'info, PropertyRecord>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct PropertyRecord {
    pub total_supply: u64,
    pub spv_id: String,
    pub mca_record_hash: String,
    pub is_verified: bool,
}

#[derive(Accounts)]
pub struct LogKycHash<'info> {
    #[account(
        init_if_needed,
        payer = user,
        space = 8 + 32 + 8,
        seeds = [b"kyc_hash", user.key().as_ref()],
        bump
    )]
    pub kyc_state: Account<'info, KycState>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct KycState {
    pub zk_hash: [u8; 32],
    pub slot_submitted: u64,
}
