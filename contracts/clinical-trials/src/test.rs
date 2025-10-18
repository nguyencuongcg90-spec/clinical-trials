#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, BytesN, Env, String};

#[test]
fn test_initialize() {
    let env = Env::default();
    env.mock_all_auths();
    
    let admin = Address::generate(&env);
    let contract_id = env.register_contract(None, ClinicalTrialsContract);
    let client = ClinicalTrialsContractClient::new(&env, &contract_id);

    client.initialize(&admin);
    assert_eq!(client.get_trial_count(), 0);
    assert_eq!(client.get_participant_count(), 0);
}

#[test]
fn test_create_trial() {
    let env = Env::default();
    env.mock_all_auths();
    
    let admin = Address::generate(&env);
    let pi = Address::generate(&env);
    let trial_id = BytesN::from_array(&env, &[1u8; 32]);
    let contract_id = env.register_contract(None, ClinicalTrialsContract);
    let client = ClinicalTrialsContractClient::new(&env, &contract_id);

    client.initialize(&admin);
    
    let title = String::from_str(&env, "COVID-19 Trial");
    let protocol = String::from_str(&env, "QmHash");
    
    client.create_trial(&trial_id, &title, &pi, &protocol);
    assert_eq!(client.get_trial_count(), 1);
    
    let trial = client.get_trial(&trial_id);
    assert_eq!(trial.title, title);
}
