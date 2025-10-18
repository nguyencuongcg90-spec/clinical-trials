import { Buffer } from "buffer";
import { Client as ContractClient, Spec as ContractSpec, } from '@stellar/stellar-sdk/contract';
export * from '@stellar/stellar-sdk';
export * as contract from '@stellar/stellar-sdk/contract';
export * as rpc from '@stellar/stellar-sdk/rpc';
if (typeof window !== 'undefined') {
    //@ts-ignore Buffer exists
    window.Buffer = window.Buffer || Buffer;
}
export const networks = {
    testnet: {
        networkPassphrase: "Test SDF Network ; September 2015",
        contractId: "CDWCWGS3JOCUPN6UQ2Y4GFS2M33PEK35FDMJCYLAJYHTE6HGDJAE6O24",
    }
};
export const TrialError = {
    1: { message: "TrialAlreadyExists" },
    2: { message: "TrialNotFound" },
    3: { message: "Unauthorized" },
    4: { message: "ParticipantAlreadyEnrolled" },
    5: { message: "ParticipantNotFound" },
    6: { message: "TrialNotActive" },
    7: { message: "InstitutionNotAuthorized" }
};
export var TrialStatus;
(function (TrialStatus) {
    TrialStatus[TrialStatus["Planning"] = 1] = "Planning";
    TrialStatus[TrialStatus["Recruiting"] = 2] = "Recruiting";
    TrialStatus[TrialStatus["Active"] = 3] = "Active";
    TrialStatus[TrialStatus["Completed"] = 4] = "Completed";
})(TrialStatus || (TrialStatus = {}));
export class Client extends ContractClient {
    options;
    static async deploy(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options) {
        return ContractClient.deploy(null, options);
    }
    constructor(options) {
        super(new ContractSpec(["AAAABAAAAAAAAAAAAAAAClRyaWFsRXJyb3IAAAAAAAcAAAAAAAAAElRyaWFsQWxyZWFkeUV4aXN0cwAAAAAAAQAAAAAAAAANVHJpYWxOb3RGb3VuZAAAAAAAAAIAAAAAAAAADFVuYXV0aG9yaXplZAAAAAMAAAAAAAAAGlBhcnRpY2lwYW50QWxyZWFkeUVucm9sbGVkAAAAAAAEAAAAAAAAABNQYXJ0aWNpcGFudE5vdEZvdW5kAAAAAAUAAAAAAAAADlRyaWFsTm90QWN0aXZlAAAAAAAGAAAAAAAAABhJbnN0aXR1dGlvbk5vdEF1dGhvcml6ZWQAAAAH",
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
            "AAAAAAAAAAAAAAAVZ2V0X3BhcnRpY2lwYW50X2NvdW50AAAAAAAAAAAAAAEAAAAE"]), options);
        this.options = options;
    }
    fromJSON = {
        initialize: (this.txFromJSON),
        register_institution: (this.txFromJSON),
        create_trial: (this.txFromJSON),
        update_trial_status: (this.txFromJSON),
        enroll_participant: (this.txFromJSON),
        get_trial: (this.txFromJSON),
        get_participant: (this.txFromJSON),
        get_institution: (this.txFromJSON),
        get_trial_count: (this.txFromJSON),
        get_participant_count: (this.txFromJSON)
    };
}
