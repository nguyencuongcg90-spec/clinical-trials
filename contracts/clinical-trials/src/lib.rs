#![no_std]

//! Clinical Trials Smart Contract for Stellar Blockchain
//! 
//! Enables secure data sharing and trial management between healthcare institutions

use soroban_sdk::{contract, contractimpl, contracttype, contracterror, Address, Env, String, BytesN, symbol_short};

#[contracterror]
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
#[repr(u32)]
pub enum TrialError {
    TrialAlreadyExists = 1,
    TrialNotFound = 2,
    Unauthorized = 3,
    ParticipantAlreadyEnrolled = 4,
    ParticipantNotFound = 5,
    TrialNotActive = 6,
    InstitutionNotAuthorized = 7,
}

#[contracttype]
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
#[repr(u32)]
pub enum TrialStatus {
    Planning = 1,
    Recruiting = 2,
    Active = 3,
    Completed = 4,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ClinicalTrial {
    pub trial_id: BytesN<32>,
    pub title: String,
    pub principal_investigator: Address,
    pub protocol_hash: String,
    pub status: TrialStatus,
    pub participant_count: u32,
    pub created_at: u64,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Participant {
    pub participant_id: BytesN<32>,
    pub trial_id: BytesN<32>,
    pub institution: Address,
    pub consent_hash: String,
    pub enrolled_at: u64,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Institution {
    pub address: Address,
    pub name: String,
    pub is_approved: bool,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Trial(BytesN<32>),
    Participant(BytesN<32>),
    Institution(Address),
    TrialCount,
    ParticipantCount,
}

#[contract]
pub struct ClinicalTrialsContract;

#[contractimpl]
impl ClinicalTrialsContract {
    pub fn initialize(env: Env, admin: Address) -> Result<(), TrialError> {
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::TrialCount, &0u32);
        env.storage().instance().set(&DataKey::ParticipantCount, &0u32);
        env.events().publish((symbol_short!("init"),), admin);
        Ok(())
    }

    pub fn register_institution(env: Env, institution_address: Address, name: String) -> Result<(), TrialError> {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();
        
        let institution = Institution {
            address: institution_address.clone(),
            name,
            is_approved: true,
        };
        
        env.storage().instance().set(&DataKey::Institution(institution_address.clone()), &institution);
        env.events().publish((symbol_short!("inst_reg"),), institution_address);
        Ok(())
    }

    pub fn create_trial(
        env: Env,
        trial_id: BytesN<32>,
        title: String,
        principal_investigator: Address,
        protocol_hash: String,
    ) -> Result<(), TrialError> {
        principal_investigator.require_auth();

        if env.storage().instance().has(&DataKey::Trial(trial_id.clone())) {
            return Err(TrialError::TrialAlreadyExists);
        }

        let trial = ClinicalTrial {
            trial_id: trial_id.clone(),
            title,
            principal_investigator: principal_investigator.clone(),
            protocol_hash,
            status: TrialStatus::Planning,
            participant_count: 0,
            created_at: env.ledger().timestamp(),
        };

        env.storage().instance().set(&DataKey::Trial(trial_id.clone()), &trial);
        
        let count: u32 = env.storage().instance().get(&DataKey::TrialCount).unwrap_or(0);
        env.storage().instance().set(&DataKey::TrialCount, &(count + 1));

        env.events().publish((symbol_short!("trial_cr"), trial_id), principal_investigator);
        Ok(())
    }

    pub fn update_trial_status(env: Env, trial_id: BytesN<32>, new_status: TrialStatus) -> Result<(), TrialError> {
        let mut trial: ClinicalTrial = env.storage().instance()
            .get(&DataKey::Trial(trial_id.clone()))
            .ok_or(TrialError::TrialNotFound)?;

        trial.principal_investigator.require_auth();
        trial.status = new_status;
        env.storage().instance().set(&DataKey::Trial(trial_id.clone()), &trial);
        env.events().publish((symbol_short!("status"), trial_id), new_status as u32);
        Ok(())
    }

    pub fn enroll_participant(
        env: Env,
        participant_id: BytesN<32>,
        trial_id: BytesN<32>,
        institution: Address,
        consent_hash: String,
    ) -> Result<(), TrialError> {
        institution.require_auth();

        if env.storage().instance().has(&DataKey::Participant(participant_id.clone())) {
            return Err(TrialError::ParticipantAlreadyEnrolled);
        }

        let mut trial: ClinicalTrial = env.storage().instance()
            .get(&DataKey::Trial(trial_id.clone()))
            .ok_or(TrialError::TrialNotFound)?;

        let participant = Participant {
            participant_id: participant_id.clone(),
            trial_id: trial_id.clone(),
            institution: institution.clone(),
            consent_hash,
            enrolled_at: env.ledger().timestamp(),
        };

        env.storage().instance().set(&DataKey::Participant(participant_id.clone()), &participant);

        trial.participant_count += 1;
        env.storage().instance().set(&DataKey::Trial(trial_id.clone()), &trial);

        let count: u32 = env.storage().instance().get(&DataKey::ParticipantCount).unwrap_or(0);
        env.storage().instance().set(&DataKey::ParticipantCount, &(count + 1));

        env.events().publish((symbol_short!("enroll"), trial_id, participant_id), institution);
        Ok(())
    }

    pub fn get_trial(env: Env, trial_id: BytesN<32>) -> Result<ClinicalTrial, TrialError> {
        env.storage().instance().get(&DataKey::Trial(trial_id))
            .ok_or(TrialError::TrialNotFound)
    }

    pub fn get_participant(env: Env, participant_id: BytesN<32>) -> Result<Participant, TrialError> {
        env.storage().instance().get(&DataKey::Participant(participant_id))
            .ok_or(TrialError::ParticipantNotFound)
    }

    pub fn get_institution(env: Env, institution_address: Address) -> Result<Institution, TrialError> {
        env.storage().instance().get(&DataKey::Institution(institution_address))
            .ok_or(TrialError::InstitutionNotAuthorized)
    }

    pub fn get_trial_count(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::TrialCount).unwrap_or(0)
    }

    pub fn get_participant_count(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::ParticipantCount).unwrap_or(0)
    }
}

mod test;
