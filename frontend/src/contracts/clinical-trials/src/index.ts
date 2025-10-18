import { Buffer } from "buffer";
import { Address } from '@stellar/stellar-sdk';
import {
  AssembledTransaction,
  Client as ContractClient,
  ClientOptions as ContractClientOptions,
  MethodOptions,
  Result,
  Spec as ContractSpec,
} from '@stellar/stellar-sdk/contract';
import type {
  u32,
  i32,
  u64,
  i64,
  u128,
  i128,
  u256,
  i256,
  Option,
  Typepoint,
  Duration,
} from '@stellar/stellar-sdk/contract';
export * from '@stellar/stellar-sdk'
export * as contract from '@stellar/stellar-sdk/contract'
export * as rpc from '@stellar/stellar-sdk/rpc'

if (typeof window !== 'undefined') {
  //@ts-ignore Buffer exists
  window.Buffer = window.Buffer || Buffer;
}


export const networks = {
  testnet: {
    networkPassphrase: "Test SDF Network ; September 2015",
    contractId: "CDWCWGS3JOCUPN6UQ2Y4GFS2M33PEK35FDMJCYLAJYHTE6HGDJAE6O24",
  }
} as const

export const TrialError = {
  1: {message:"TrialAlreadyExists"},
  2: {message:"TrialNotFound"},
  3: {message:"Unauthorized"},
  4: {message:"ParticipantAlreadyEnrolled"},
  5: {message:"ParticipantNotFound"},
  6: {message:"TrialNotActive"},
  7: {message:"InstitutionNotAuthorized"}
}

export enum TrialStatus {
  Planning = 1,
  Recruiting = 2,
  Active = 3,
  Completed = 4,
}


export interface ClinicalTrial {
  created_at: u64;
  participant_count: u32;
  principal_investigator: string;
  protocol_hash: string;
  status: TrialStatus;
  title: string;
  trial_id: Buffer;
}


export interface Participant {
  consent_hash: string;
  enrolled_at: u64;
  institution: string;
  participant_id: Buffer;
  trial_id: Buffer;
}


export interface Institution {
  address: string;
  is_approved: boolean;
  name: string;
}

export type DataKey = {tag: "Admin", values: void} | {tag: "Trial", values: readonly [Buffer]} | {tag: "Participant", values: readonly [Buffer]} | {tag: "Institution", values: readonly [string]} | {tag: "TrialCount", values: void} | {tag: "ParticipantCount", values: void};

export interface Client {
  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  initialize: ({admin}: {admin: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a register_institution transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  register_institution: ({institution_address, name}: {institution_address: string, name: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a create_trial transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  create_trial: ({trial_id, title, principal_investigator, protocol_hash}: {trial_id: Buffer, title: string, principal_investigator: string, protocol_hash: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a update_trial_status transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  update_trial_status: ({trial_id, new_status}: {trial_id: Buffer, new_status: TrialStatus}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a enroll_participant transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  enroll_participant: ({participant_id, trial_id, institution, consent_hash}: {participant_id: Buffer, trial_id: Buffer, institution: string, consent_hash: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_trial transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_trial: ({trial_id}: {trial_id: Buffer}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<ClinicalTrial>>>

  /**
   * Construct and simulate a get_participant transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_participant: ({participant_id}: {participant_id: Buffer}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<Participant>>>

  /**
   * Construct and simulate a get_institution transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_institution: ({institution_address}: {institution_address: string}, options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<Result<Institution>>>

  /**
   * Construct and simulate a get_trial_count transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_trial_count: (options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a get_participant_count transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_participant_count: (options?: {
    /**
     * The fee to pay for the transaction. Default: BASE_FEE
     */
    fee?: number;

    /**
     * The maximum amount of time to wait for the transaction to complete. Default: DEFAULT_TIMEOUT
     */
    timeoutInSeconds?: number;

    /**
     * Whether to automatically simulate the transaction when constructing the AssembledTransaction. Default: true
     */
    simulate?: boolean;
  }) => Promise<AssembledTransaction<u32>>

}
export class Client extends ContractClient {
  static async deploy<T = Client>(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options: MethodOptions &
      Omit<ContractClientOptions, "contractId"> & {
        /** The hash of the Wasm blob, which must already be installed on-chain. */
        wasmHash: Buffer | string;
        /** Salt used to generate the contract's ID. Passed through to {@link Operation.createCustomContract}. Default: random. */
        salt?: Buffer | Uint8Array;
        /** The format used to decode `wasmHash`, if it's provided as a string. */
        format?: "hex" | "base64";
      }
  ): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(null, options)
  }
  constructor(public readonly options: ContractClientOptions) {
    super(
      new ContractSpec([ "AAAABAAAAAAAAAAAAAAAClRyaWFsRXJyb3IAAAAAAAcAAAAAAAAAElRyaWFsQWxyZWFkeUV4aXN0cwAAAAAAAQAAAAAAAAANVHJpYWxOb3RGb3VuZAAAAAAAAAIAAAAAAAAADFVuYXV0aG9yaXplZAAAAAMAAAAAAAAAGlBhcnRpY2lwYW50QWxyZWFkeUVucm9sbGVkAAAAAAAEAAAAAAAAABNQYXJ0aWNpcGFudE5vdEZvdW5kAAAAAAUAAAAAAAAADlRyaWFsTm90QWN0aXZlAAAAAAAGAAAAAAAAABhJbnN0aXR1dGlvbk5vdEF1dGhvcml6ZWQAAAAH",
        "AAAAAwAAAAAAAAAAAAAAC1RyaWFsU3RhdHVzAAAAAAQAAAAAAAAACFBsYW5uaW5nAAAAAQAAAAAAAAAKUmVjcnVpdGluZwAAAAAAAgAAAAAAAAAGQWN0aXZlAAAAAAADAAAAAAAAAAlDb21wbGV0ZWQAAAAAAAAE",
        "AAAAAQAAAAAAAAAAAAAADUNsaW5pY2FsVHJpYWwAAAAAAAAHAAAAAAAAAApjcmVhdGVkX2F0AAAAAAAGAAAAAAAAABFwYXJ0aWNpcGFudF9jb3VudAAAAAAAAAQAAAAAAAAAFnByaW5jaXBhbF9pbnZlc3RpZ2F0b3IAAAAAABMAAAAAAAAADXByb3RvY29sX2hhc2gAAAAAAAAQAAAAAAAAAAZzdGF0dXMAAAAAB9AAAAALVHJpYWxTdGF0dXMAAAAAAAAAAAV0aXRsZQAAAAAAABAAAAAAAAAACHRyaWFsX2lkAAAD7gAAACA=",
        "AAAAAQAAAAAAAAAAAAAAC1BhcnRpY2lwYW50AAAAAAUAAAAAAAAADGNvbnNlbnRfaGFzaAAAABAAAAAAAAAAC2Vucm9sbGVkX2F0AAAAAAYAAAAAAAAAC2luc3RpdHV0aW9uAAAAABMAAAAAAAAADnBhcnRpY2lwYW50X2lkAAAAAAPuAAAAIAAAAAAAAAAIdHJpYWxfaWQAAAPuAAAAIA==",
        "AAAAAQAAAAAAAAAAAAAAC0luc3RpdHV0aW9uAAAAAAMAAAAAAAAAB2FkZHJlc3MAAAAAEwAAAAAAAAALaXNfYXBwcm92ZWQAAAAAAQAAAAAAAAAEbmFtZQAAABA=",
        "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABgAAAAAAAAAAAAAABUFkbWluAAAAAAAAAQAAAAAAAAAFVHJpYWwAAAAAAAABAAAD7gAAACAAAAABAAAAAAAAAAtQYXJ0aWNpcGFudAAAAAABAAAD7gAAACAAAAABAAAAAAAAAAtJbnN0aXR1dGlvbgAAAAABAAAAEwAAAAAAAAAAAAAAClRyaWFsQ291bnQAAAAAAAAAAAAAAAAAEFBhcnRpY2lwYW50Q291bnQ=",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAAAQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVHJpYWxFcnJvcgAA",
        "AAAAAAAAAAAAAAAUcmVnaXN0ZXJfaW5zdGl0dXRpb24AAAACAAAAAAAAABNpbnN0aXR1dGlvbl9hZGRyZXNzAAAAABMAAAAAAAAABG5hbWUAAAAQAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVHJpYWxFcnJvcgAA",
        "AAAAAAAAAAAAAAAMY3JlYXRlX3RyaWFsAAAABAAAAAAAAAAIdHJpYWxfaWQAAAPuAAAAIAAAAAAAAAAFdGl0bGUAAAAAAAAQAAAAAAAAABZwcmluY2lwYWxfaW52ZXN0aWdhdG9yAAAAAAATAAAAAAAAAA1wcm90b2NvbF9oYXNoAAAAAAAAEAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClRyaWFsRXJyb3IAAA==",
        "AAAAAAAAAAAAAAATdXBkYXRlX3RyaWFsX3N0YXR1cwAAAAACAAAAAAAAAAh0cmlhbF9pZAAAA+4AAAAgAAAAAAAAAApuZXdfc3RhdHVzAAAAAAfQAAAAC1RyaWFsU3RhdHVzAAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClRyaWFsRXJyb3IAAA==",
        "AAAAAAAAAAAAAAASZW5yb2xsX3BhcnRpY2lwYW50AAAAAAAEAAAAAAAAAA5wYXJ0aWNpcGFudF9pZAAAAAAD7gAAACAAAAAAAAAACHRyaWFsX2lkAAAD7gAAACAAAAAAAAAAC2luc3RpdHV0aW9uAAAAABMAAAAAAAAADGNvbnNlbnRfaGFzaAAAABAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApUcmlhbEVycm9yAAA=",
        "AAAAAAAAAAAAAAAJZ2V0X3RyaWFsAAAAAAAAAQAAAAAAAAAIdHJpYWxfaWQAAAPuAAAAIAAAAAEAAAPpAAAH0AAAAA1DbGluaWNhbFRyaWFsAAAAAAAH0AAAAApUcmlhbEVycm9yAAA=",
        "AAAAAAAAAAAAAAAPZ2V0X3BhcnRpY2lwYW50AAAAAAEAAAAAAAAADnBhcnRpY2lwYW50X2lkAAAAAAPuAAAAIAAAAAEAAAPpAAAH0AAAAAtQYXJ0aWNpcGFudAAAAAfQAAAAClRyaWFsRXJyb3IAAA==",
        "AAAAAAAAAAAAAAAPZ2V0X2luc3RpdHV0aW9uAAAAAAEAAAAAAAAAE2luc3RpdHV0aW9uX2FkZHJlc3MAAAAAEwAAAAEAAAPpAAAH0AAAAAtJbnN0aXR1dGlvbgAAAAfQAAAAClRyaWFsRXJyb3IAAA==",
        "AAAAAAAAAAAAAAAPZ2V0X3RyaWFsX2NvdW50AAAAAAAAAAABAAAABA==",
        "AAAAAAAAAAAAAAAVZ2V0X3BhcnRpY2lwYW50X2NvdW50AAAAAAAAAAAAAAEAAAAE" ]),
      options
    )
  }
  public readonly fromJSON = {
    initialize: this.txFromJSON<Result<void>>,
        register_institution: this.txFromJSON<Result<void>>,
        create_trial: this.txFromJSON<Result<void>>,
        update_trial_status: this.txFromJSON<Result<void>>,
        enroll_participant: this.txFromJSON<Result<void>>,
        get_trial: this.txFromJSON<Result<ClinicalTrial>>,
        get_participant: this.txFromJSON<Result<Participant>>,
        get_institution: this.txFromJSON<Result<Institution>>,
        get_trial_count: this.txFromJSON<u32>,
        get_participant_count: this.txFromJSON<u32>
  }
}