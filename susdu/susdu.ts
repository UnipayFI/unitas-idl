/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/susdu.json`.
 */
export type Susdu = {
  "address": "SUSD2TSk8DJodCkPviKb2okzbeQ597kCBjLVjq3G7pp",
  "metadata": {
    "name": "susdu",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [],
  "accounts": [
    {
      "name": "accessRegistry",
      "discriminator": [
        238,
        137,
        96,
        52,
        107,
        187,
        17,
        132
      ]
    },
    {
      "name": "accessRole",
      "discriminator": [
        8,
        82,
        218,
        99,
        28,
        201,
        207,
        52
      ]
    },
    {
      "name": "susduConfig",
      "discriminator": [
        73,
        75,
        176,
        107,
        251,
        133,
        115,
        150
      ]
    }
  ],
  "events": [
    {
      "name": "adminTransferCompleted",
      "discriminator": [
        59,
        133,
        122,
        193,
        164,
        142,
        48,
        94
      ]
    },
    {
      "name": "adminTransferProposed",
      "discriminator": [
        203,
        168,
        175,
        51,
        239,
        104,
        20,
        85
      ]
    },
    {
      "name": "susduConfigInitialized",
      "discriminator": [
        39,
        98,
        193,
        12,
        28,
        155,
        116,
        102
      ]
    },
    {
      "name": "susduMetadataUpdated",
      "discriminator": [
        107,
        138,
        1,
        83,
        116,
        211,
        119,
        192
      ]
    },
    {
      "name": "susduTokenCreated",
      "discriminator": [
        118,
        127,
        25,
        21,
        134,
        213,
        18,
        209
      ]
    },
    {
      "name": "susduTokenMinted",
      "discriminator": [
        19,
        196,
        100,
        20,
        47,
        21,
        211,
        121
      ]
    },
    {
      "name": "susduTokenRedeemed",
      "discriminator": [
        120,
        53,
        125,
        39,
        80,
        104,
        101,
        231
      ]
    },
    {
      "name": "susduTokenRedistributed",
      "discriminator": [
        179,
        248,
        94,
        182,
        230,
        82,
        6,
        220
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "configAlreadyInitialized",
      "msg": "Config already initialized"
    },
    {
      "code": 6001,
      "name": "configNotInitialized",
      "msg": "Config not initialized"
    },
    {
      "code": 6002,
      "name": "configAlreadySetupSusdu",
      "msg": "Config already setup susdu"
    },
    {
      "code": 6003,
      "name": "configNotSetupSusdu",
      "msg": "Config not setup susdu"
    },
    {
      "code": 6004,
      "name": "proposedAdminAlreadySet",
      "msg": "Proposed admin already set"
    },
    {
      "code": 6005,
      "name": "proposedAdminIsCurrentAdmin",
      "msg": "Proposed admin is current admin"
    },
    {
      "code": 6006,
      "name": "unauthorizedRole",
      "msg": "Unauthorized role"
    },
    {
      "code": 6007,
      "name": "invalidAdminAuthority",
      "msg": "Invalid admin authority"
    },
    {
      "code": 6008,
      "name": "insufficientSusdu",
      "msg": "Insufficient susdu"
    },
    {
      "code": 6009,
      "name": "amountMustBeGreaterThanZero",
      "msg": "Amount must be greater than zero"
    },
    {
      "code": 6010,
      "name": "invalidSusduAmount",
      "msg": "Invalid susdu amount"
    },
    {
      "code": 6011,
      "name": "invalidSusduTokenAccount",
      "msg": "Invalid susdu token account"
    },
    {
      "code": 6012,
      "name": "invalidReceiverSusduTokenAccount",
      "msg": "Invalid receiver susdu token account"
    },
    {
      "code": 6013,
      "name": "invalidSusduToken",
      "msg": "Invalid susdu token"
    },
    {
      "code": 6014,
      "name": "accessRoleNotInitialized",
      "msg": "Access role not initialized"
    },
    {
      "code": 6015,
      "name": "accessRegistryMismatch",
      "msg": "Access registry mismatch"
    },
    {
      "code": 6016,
      "name": "mathOverflow",
      "msg": "Math overflow"
    },
    {
      "code": 6017,
      "name": "onlyAdminCanProposeNewAdmin",
      "msg": "Only the current admin can propose a new admin"
    },
    {
      "code": 6018,
      "name": "onlyProposedAdminCanAccept",
      "msg": "Only the proposed admin can accept the transfer"
    },
    {
      "code": 6019,
      "name": "noPendingAdminTransfer",
      "msg": "No pending admin transfer"
    }
  ],
  "types": [
    {
      "name": "accessRegistry",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "isInitialized",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "accessRole",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "role",
            "type": {
              "defined": {
                "name": "role"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "isInitialized",
            "type": "bool"
          },
          {
            "name": "accessRegistry",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "adminTransferCompleted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduConfig",
            "type": "pubkey"
          },
          {
            "name": "previousAdmin",
            "type": "pubkey"
          },
          {
            "name": "newAdmin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "adminTransferProposed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduConfig",
            "type": "pubkey"
          },
          {
            "name": "currentAdmin",
            "type": "pubkey"
          },
          {
            "name": "proposedAdmin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "createSusduArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          },
          {
            "name": "decimals",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "metadataFieldArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "role",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "guardianAdmin"
          },
          {
            "name": "usduMinter"
          },
          {
            "name": "usduRedeemer"
          },
          {
            "name": "susduMinter"
          },
          {
            "name": "susduRedeemer"
          },
          {
            "name": "susduDistributor"
          },
          {
            "name": "collateralDepositor"
          },
          {
            "name": "collateralWithdrawer"
          },
          {
            "name": "fundCustodian"
          },
          {
            "name": "vaultAdmin"
          },
          {
            "name": "rewardDistributor"
          }
        ]
      }
    },
    {
      "name": "susduConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          },
          {
            "name": "accessRegistry",
            "type": "pubkey"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "isInitialized",
            "type": "bool"
          },
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "susduTokenBump",
            "type": "u8"
          },
          {
            "name": "isSusduTokenInitialized",
            "type": "bool"
          },
          {
            "name": "totalSupply",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "susduConfigInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduConfig",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "accessRegistry",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "susduMetadataUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "susduTokenCreated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "decimals",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "susduTokenMinted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "receiver",
            "type": "pubkey"
          },
          {
            "name": "receiverTokenAccount",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "susduTokenRedeemed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "caller",
            "type": "pubkey"
          },
          {
            "name": "callerTokenAccount",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "susduTokenRedistributed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "from",
            "type": "pubkey"
          },
          {
            "name": "to",
            "type": "pubkey"
          }
        ]
      }
    }
  ],
  "constants": [
    {
      "name": "susduConfigSeed",
      "type": "string",
      "value": "\"susdu-config\""
    },
    {
      "name": "susduSeed",
      "type": "string",
      "value": "\"susdu-spl-token\""
    }
  ]
};

