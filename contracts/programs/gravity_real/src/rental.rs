use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};
use crate::PropertyRecord;

#[derive(Accounts)]
pub struct DepositYield<'info> {
    #[account(mut)]
    pub admin: Signer<'info>,
    #[account(mut)]
    pub admin_stablecoin_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub property_vault: Account<'info, TokenAccount>,
    #[account(mut)]
    pub property_record: Account<'info, PropertyRecord>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct ClaimYield<'info> {
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(mut)]
    pub user_property_token: Account<'info, TokenAccount>,
    #[account(mut)]
    pub user_stablecoin_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub property_vault: Account<'info, TokenAccount>,
    pub property_record: Account<'info, PropertyRecord>,
    
    // PDA to track if user already claimed for the current period
    #[account(
        init_if_needed,
        payer = user,
        space = 8 + 8 + 8,
        seeds = [b"claim_record", user.key().as_ref(), property_record.key().as_ref()],
        bump
    )]
    pub claim_record: Account<'info, ClaimRecord>,
    pub system_program: Program<'info, System>,
    pub token_program: Program<'info, Token>,
}

#[account]
pub struct ClaimRecord {
    pub last_claimed_epoch: u64,
    pub total_claimed: u64,
}

pub fn deposit_yield(ctx: Context<DepositYield>, amount: u64) -> Result<()> {
    // Admin deposits stablecoins into the property's reward vault
    let cpi_accounts = Transfer {
        from: ctx.accounts.admin_stablecoin_account.to_account_info(),
        to: ctx.accounts.property_vault.to_account_info(),
        authority: ctx.accounts.admin.to_account_info(),
    };
    let cpi_program = ctx.accounts.token_program.to_account_info();
    let cpi_ctx = CpiContext::new(cpi_program, cpi_accounts);
    token::transfer(cpi_ctx, amount)?;
    
    msg!("Yield deposited: {}", amount);
    Ok(())
}

pub fn claim_yield(ctx: Context<ClaimYield>) -> Result<()> {
    // Simplified pulling mechanism
    // In production, an exact calculation based on `current_vault_balance / total_supply * user_balance`
    // using a precise snapshot mechanism is required.
    
    let user_balance = ctx.accounts.user_property_token.amount;
    let total_supply = ctx.accounts.property_record.total_supply;
    
    require!(user_balance > 0, ErrorCode::NoHoldings);
    
    // Example math: user gets their proportional share of the current vault
    let vault_balance = ctx.accounts.property_vault.amount;
    let share = (vault_balance as u128)
        .checked_mul(user_balance as u128)
        .unwrap()
        .checked_div(total_supply as u128)
        .unwrap() as u64;
        
    require!(share > 0, ErrorCode::ZeroShare);
    
    // Vault PDA signs the transfer
    let property_key = ctx.accounts.property_record.key();
    let seeds = &[
        b"vault_authority".as_ref(),
        property_key.as_ref(),
        // &[bump_seed]
    ];
    let signer = &[&seeds[..]];
    
    let cpi_accounts = Transfer {
        from: ctx.accounts.property_vault.to_account_info(),
        to: ctx.accounts.user_stablecoin_account.to_account_info(),
        authority: ctx.accounts.property_vault.to_account_info(), // Must be vault authority PDA
    };
    let cpi_program = ctx.accounts.token_program.to_account_info();
    let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);
    token::transfer(cpi_ctx, share)?;
    
    ctx.accounts.claim_record.total_claimed += share;
    
    msg!("User successfully claimed yield: {}", share);
    Ok(())
}

#[error_code]
pub enum ErrorCode {
    #[msg("User has no property token holdings")]
    NoHoldings,
    #[msg("Calculated share is zero")]
    ZeroShare,
}
