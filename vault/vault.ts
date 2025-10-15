/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/vault.json`.
 */
export type Vault = {
  "address": "VALT7AM76ZWfRhjVeYQRrLvNRLvqBzNs8dTsAcLW3jj",
  "metadata": {
    "name": "vault",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "acceptAdminTransfer",
      "discriminator": [
        89,
        211,
        96,
        212,
        233,
        0,
        251,
        7
      ],
      "accounts": [
        {
          "name": "newAdmin",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "adjustCooldown",
      "discriminator": [
        183,
        214,
        209,
        179,
        46,
        227,
        196,
        177
      ],
      "accounts": [
        {
          "name": "vaultConfig",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "cooldownDuration",
          "type": "u64"
        }
      ]
    },
    {
      "name": "depositCollateralMintUsdu",
      "discriminator": [
        148,
        136,
        171,
        184,
        166,
        184,
        1,
        222
      ],
      "accounts": [
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "usduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "usduMinter",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "vaultConfig"
              },
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  100,
                  117,
                  95,
                  109,
                  105,
                  110,
                  116,
                  101,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "collateralDepositor",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  108,
                  108,
                  97,
                  116,
                  101,
                  114,
                  97,
                  108,
                  95,
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116,
                  111,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "fundCustodian",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "fund"
              },
              {
                "kind": "const",
                "value": [
                  102,
                  117,
                  110,
                  100,
                  95,
                  99,
                  117,
                  115,
                  116,
                  111,
                  100,
                  105,
                  97,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "benefactor"
        },
        {
          "name": "beneficiary"
        },
        {
          "name": "fund"
        },
        {
          "name": "benefactorCollateralTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "benefactor"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "collateralToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "fundCollateralTokenAccount",
          "docs": [
            "Note: Collateral is directly transferred to fund_collateral_token_account",
            "This is part of the business requirement, where the fund account is controlled by a trusted entity"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "fund"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "collateralToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "beneficiaryUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "beneficiary"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "collateralToken"
        },
        {
          "name": "usduToken",
          "writable": true
        },
        {
          "name": "usduProgram",
          "address": "USDuuELLS5piwJ7vmMoKByqxaguyZov7CxKQHYRBvo5"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "collateralTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "collateralAmount",
          "type": "u64"
        },
        {
          "name": "usduAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "distributeUsduReward",
      "discriminator": [
        121,
        81,
        140,
        81,
        144,
        31,
        240,
        227
      ],
      "accounts": [
        {
          "name": "caller",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "callerUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "caller"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultStakePoolUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  107,
                  101,
                  45,
                  112,
                  111,
                  111,
                  108,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "distributeRewarder",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "caller"
              },
              {
                "kind": "const",
                "value": [
                  114,
                  101,
                  119,
                  97,
                  114,
                  100,
                  95,
                  100,
                  105,
                  115,
                  116,
                  114,
                  105,
                  98,
                  117,
                  116,
                  111,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "susduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "susduToken"
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "usduAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "emergencyResetTotalCooldownUsduAmount",
      "discriminator": [
        233,
        93,
        178,
        121,
        136,
        247,
        186,
        16
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "newAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "emergencyWithdrawVaultSiloUsdu",
      "discriminator": [
        50,
        46,
        134,
        85,
        226,
        217,
        112,
        148
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSiloUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  105,
                  108,
                  111,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          },
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "receiverUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "emergencyWithdrawVaultStakePoolUsdu",
      "discriminator": [
        3,
        154,
        130,
        91,
        231,
        115,
        245,
        201
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultStakePoolUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  107,
                  101,
                  45,
                  112,
                  111,
                  111,
                  108,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          },
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "receiverUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "emergencyWithdrawVaultSusdu",
      "discriminator": [
        73,
        131,
        188,
        185,
        44,
        190,
        209,
        83
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  116,
                  111,
                  107,
                  101,
                  110,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          },
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "receiverSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "susduTokenProgram"
              },
              {
                "kind": "account",
                "path": "susduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "susduToken"
        },
        {
          "name": "susduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "emergencyWithdrawVaultUsdu",
      "discriminator": [
        6,
        66,
        121,
        248,
        126,
        30,
        156,
        42
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  117,
                  115,
                  100,
                  117,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          },
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "receiverUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initVaultConfig",
      "discriminator": [
        41,
        194,
        69,
        254,
        196,
        246,
        226,
        195
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "susduToken"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "cooldownDuration",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initVaultState",
      "discriminator": [
        96,
        120,
        23,
        100,
        153,
        11,
        13,
        165
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initVaultStateSiloUsduTokenAccount",
      "discriminator": [
        150,
        115,
        159,
        10,
        244,
        218,
        106,
        138
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "usduToken"
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSiloUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  105,
                  108,
                  111,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initVaultStateStakePoolUsduTokenAccount",
      "discriminator": [
        209,
        85,
        40,
        72,
        104,
        106,
        167,
        176
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "usduToken"
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultStakePoolUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  107,
                  101,
                  45,
                  112,
                  111,
                  111,
                  108,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initVaultStateSusduTokenAccount",
      "discriminator": [
        125,
        160,
        173,
        233,
        201,
        6,
        103,
        45
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  116,
                  111,
                  107,
                  101,
                  110,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "susduToken"
        },
        {
          "name": "susduTokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initVaultStateUsduTokenAccount",
      "discriminator": [
        92,
        129,
        8,
        104,
        172,
        66,
        152,
        8
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  117,
                  115,
                  100,
                  117,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "proposeNewAdmin",
      "discriminator": [
        232,
        189,
        155,
        60,
        4,
        68,
        17,
        188
      ],
      "accounts": [
        {
          "name": "currentAdmin",
          "writable": true,
          "signer": true
        },
        {
          "name": "proposedAdmin"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "redeemUsduWithdrawCollateral",
      "discriminator": [
        242,
        35,
        26,
        108,
        126,
        50,
        206,
        0
      ],
      "accounts": [
        {
          "name": "vaultState",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "usduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "usduRedeemer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "vaultConfig"
              },
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  100,
                  117,
                  95,
                  114,
                  101,
                  100,
                  101,
                  101,
                  109,
                  101,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "collateralWithdrawer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  108,
                  108,
                  97,
                  116,
                  101,
                  114,
                  97,
                  108,
                  95,
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  101,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "fundCustodian",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "fund"
              },
              {
                "kind": "const",
                "value": [
                  102,
                  117,
                  110,
                  100,
                  95,
                  99,
                  117,
                  115,
                  116,
                  111,
                  100,
                  105,
                  97,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "benefactor"
        },
        {
          "name": "beneficiary"
        },
        {
          "name": "fund"
        },
        {
          "name": "beneficiaryUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "beneficiary"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "fundCollateralTokenAccount",
          "docs": [
            "Collateral is withdrawn from fund_collateral_token_account",
            "This is part of the business requirement, where the fund account is controlled by a trusted entity"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "fund"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "collateralToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  117,
                  115,
                  100,
                  117,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "benefactorCollateralTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "benefactor"
              },
              {
                "kind": "account",
                "path": "collateralTokenProgram"
              },
              {
                "kind": "account",
                "path": "collateralToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "collateralToken"
        },
        {
          "name": "usduToken",
          "writable": true
        },
        {
          "name": "usduProgram",
          "address": "USDuuELLS5piwJ7vmMoKByqxaguyZov7CxKQHYRBvo5"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "collateralTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "collateralAmount",
          "type": "u64"
        },
        {
          "name": "usduAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "redistributeLocked",
      "discriminator": [
        93,
        15,
        252,
        61,
        77,
        110,
        188,
        129
      ],
      "accounts": [
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultAdmin",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "authority"
              },
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  100,
                  109,
                  105,
                  110,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "susduRedistributor",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "vaultConfig"
              },
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  95,
                  100,
                  105,
                  115,
                  116,
                  114,
                  105,
                  98,
                  117,
                  116,
                  111,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "susduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "susduToken",
          "writable": true
        },
        {
          "name": "lockedSusduTokenAccount",
          "writable": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "receiverSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "susduTokenProgram"
              },
              {
                "kind": "account",
                "path": "susduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "susduProgram",
          "address": "SUSD2TSk8DJodCkPviKb2okzbeQ597kCBjLVjq3G7pp"
        },
        {
          "name": "susduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "stakeUsduMintSusdu",
      "discriminator": [
        20,
        15,
        120,
        241,
        40,
        12,
        245,
        17
      ],
      "accounts": [
        {
          "name": "caller",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "receiverSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "susduTokenProgram"
              },
              {
                "kind": "account",
                "path": "susduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "callerUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "caller"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "vaultStakePoolUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  107,
                  101,
                  45,
                  112,
                  111,
                  111,
                  108,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "susduMinter",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "vaultConfig"
              },
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  95,
                  109,
                  105,
                  110,
                  116,
                  101,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "usduToken",
          "writable": true
        },
        {
          "name": "susduToken",
          "writable": true
        },
        {
          "name": "vaultState",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "susduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "susduProgram",
          "address": "SUSD2TSk8DJodCkPviKb2okzbeQ597kCBjLVjq3G7pp"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "susduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "usduAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "unstakeSusdu",
      "discriminator": [
        178,
        148,
        149,
        199,
        147,
        134,
        94,
        168
      ],
      "accounts": [
        {
          "name": "caller",
          "writable": true,
          "signer": true
        },
        {
          "name": "callerSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "caller"
              },
              {
                "kind": "account",
                "path": "susduTokenProgram"
              },
              {
                "kind": "account",
                "path": "susduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "susduConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSusduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  117,
                  115,
                  100,
                  117,
                  45,
                  116,
                  111,
                  107,
                  101,
                  110,
                  45,
                  97,
                  112,
                  112,
                  114,
                  111,
                  118,
                  97,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "cooldown",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  111,
                  108,
                  100,
                  111,
                  119,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "usduToken"
              },
              {
                "kind": "account",
                "path": "caller"
              }
            ]
          }
        },
        {
          "name": "accessRegistry",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  101,
                  103,
                  105,
                  115,
                  116,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "susduRedeemer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  99,
                  99,
                  101,
                  115,
                  115,
                  45,
                  114,
                  111,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "accessRegistry"
              },
              {
                "kind": "account",
                "path": "vaultConfig"
              },
              {
                "kind": "const",
                "value": [
                  115,
                  117,
                  115,
                  100,
                  117,
                  95,
                  114,
                  101,
                  100,
                  101,
                  101,
                  109,
                  101,
                  114,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "susduToken",
          "writable": true
        },
        {
          "name": "usduToken",
          "writable": true
        },
        {
          "name": "vaultStakePoolUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  107,
                  101,
                  45,
                  112,
                  111,
                  111,
                  108,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "vaultSiloUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  105,
                  108,
                  111,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "susduProgram",
          "address": "SUSD2TSk8DJodCkPviKb2okzbeQ597kCBjLVjq3G7pp"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "susduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "susduAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "withdrawUsdu",
      "discriminator": [
        92,
        55,
        219,
        132,
        104,
        127,
        144,
        206
      ],
      "accounts": [
        {
          "name": "caller",
          "writable": true,
          "signer": true
        },
        {
          "name": "receiver"
        },
        {
          "name": "vaultConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "vaultState",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "receiverUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "receiver"
              },
              {
                "kind": "account",
                "path": "usduTokenProgram"
              },
              {
                "kind": "account",
                "path": "usduToken"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultSiloUsduTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  115,
                  105,
                  108,
                  111,
                  45,
                  117,
                  115,
                  100,
                  117
                ]
              }
            ]
          }
        },
        {
          "name": "cooldown",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  45,
                  99,
                  111,
                  111,
                  108,
                  100,
                  111,
                  119,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "usduToken"
              },
              {
                "kind": "account",
                "path": "caller"
              }
            ]
          }
        },
        {
          "name": "usduToken"
        },
        {
          "name": "usduTokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    }
  ],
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
      "name": "cooldown",
      "discriminator": [
        50,
        166,
        94,
        192,
        234,
        64,
        152,
        208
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
    },
    {
      "name": "usduConfig",
      "discriminator": [
        101,
        179,
        125,
        28,
        151,
        238,
        120,
        25
      ]
    },
    {
      "name": "vaultConfig",
      "discriminator": [
        99,
        86,
        43,
        216,
        184,
        102,
        119,
        77
      ]
    },
    {
      "name": "vaultState",
      "discriminator": [
        228,
        196,
        82,
        165,
        98,
        210,
        235,
        152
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
      "name": "cooldownAdjusted",
      "discriminator": [
        141,
        4,
        7,
        55,
        143,
        49,
        190,
        193
      ]
    },
    {
      "name": "cooldownAmountReset",
      "discriminator": [
        218,
        37,
        213,
        168,
        29,
        250,
        67,
        218
      ]
    },
    {
      "name": "cooldownFundsEmergencyWithdrawn",
      "discriminator": [
        80,
        126,
        218,
        233,
        3,
        198,
        9,
        125
      ]
    },
    {
      "name": "depositCollateralMintUsduEvent",
      "discriminator": [
        85,
        29,
        245,
        1,
        239,
        173,
        218,
        223
      ]
    },
    {
      "name": "emergencyWithdrawal",
      "discriminator": [
        225,
        77,
        96,
        117,
        149,
        211,
        83,
        71
      ]
    },
    {
      "name": "lockedSusduRedistributed",
      "discriminator": [
        224,
        86,
        195,
        214,
        164,
        14,
        227,
        212
      ]
    },
    {
      "name": "redeemUsduWithdrawCollateralEvent",
      "discriminator": [
        250,
        155,
        123,
        17,
        150,
        223,
        166,
        121
      ]
    },
    {
      "name": "redistributedSusdu",
      "discriminator": [
        185,
        134,
        236,
        191,
        175,
        236,
        146,
        75
      ]
    },
    {
      "name": "usduRewardDistributed",
      "discriminator": [
        108,
        146,
        2,
        180,
        6,
        86,
        209,
        17
      ]
    },
    {
      "name": "usduWithdrawn",
      "discriminator": [
        51,
        37,
        4,
        184,
        248,
        58,
        55,
        134
      ]
    },
    {
      "name": "vaultConfigInitialized",
      "discriminator": [
        89,
        118,
        247,
        196,
        32,
        208,
        173,
        174
      ]
    },
    {
      "name": "vaultStateInitialized",
      "discriminator": [
        227,
        242,
        239,
        226,
        168,
        116,
        192,
        27
      ]
    },
    {
      "name": "vaultTokenAccountInitialized",
      "discriminator": [
        125,
        165,
        115,
        77,
        174,
        221,
        68,
        93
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
      "name": "stateNotInitialized",
      "msg": "State not initialized"
    },
    {
      "code": 6003,
      "name": "stateAlreadyInitialized",
      "msg": "State already initialized"
    },
    {
      "code": 6004,
      "name": "initialDepositRequired",
      "msg": "Initial deposit required"
    },
    {
      "code": 6005,
      "name": "initialDepositAlreadyAdded",
      "msg": "Initial deposit already added"
    },
    {
      "code": 6006,
      "name": "insufficientInitialDeposit",
      "msg": "Insufficient initial deposit"
    },
    {
      "code": 6007,
      "name": "proposedAdminAlreadySet",
      "msg": "Proposed admin already set"
    },
    {
      "code": 6008,
      "name": "proposedAdminIsCurrentAdmin",
      "msg": "Proposed admin is current admin"
    },
    {
      "code": 6009,
      "name": "unauthorized",
      "msg": "unauthorized"
    },
    {
      "code": 6010,
      "name": "unauthorizedRole",
      "msg": "Unauthorized role"
    },
    {
      "code": 6011,
      "name": "invalidVaultAdminAuthority",
      "msg": "Invalid vault admin authority"
    },
    {
      "code": 6012,
      "name": "vaultStateAdminMismatch",
      "msg": "Vault state admin mismatch"
    },
    {
      "code": 6013,
      "name": "noDelegate",
      "msg": "No delegate"
    },
    {
      "code": 6014,
      "name": "delegateAccountMismatch",
      "msg": "Delegate account mismatch"
    },
    {
      "code": 6015,
      "name": "onlyAdminCanProposeNewAdmin",
      "msg": "Only the current admin can propose a new admin"
    },
    {
      "code": 6016,
      "name": "onlyProposedAdminCanAccept",
      "msg": "Only the proposed admin can accept the transfer"
    },
    {
      "code": 6017,
      "name": "noPendingAdminTransfer",
      "msg": "No pending admin transfer"
    },
    {
      "code": 6018,
      "name": "collateralMismatch",
      "msg": "Collateral mismatch"
    },
    {
      "code": 6019,
      "name": "invalidCollateralToken",
      "msg": "Invalid collateral token"
    },
    {
      "code": 6020,
      "name": "insufficientCollateral",
      "msg": "Insufficient collateral"
    },
    {
      "code": 6021,
      "name": "invalidPostAmountInput",
      "msg": "Invalid post amount input"
    },
    {
      "code": 6022,
      "name": "maxDepositExceeded",
      "msg": "Max deposit exceeded"
    },
    {
      "code": 6023,
      "name": "insufficientMinShares",
      "msg": "Insufficient min shares"
    },
    {
      "code": 6024,
      "name": "invalidUsduToken",
      "msg": "Invalid usdu token"
    },
    {
      "code": 6025,
      "name": "invalidSusduToken",
      "msg": "Invalid susdu token"
    },
    {
      "code": 6026,
      "name": "invalidVaultStakePoolUsduTokenAccount",
      "msg": "Invalid vault stake pool usdu token account"
    },
    {
      "code": 6027,
      "name": "invalidVaultSiloUsduTokenAccount",
      "msg": "Invalid vault silo usdu token account"
    },
    {
      "code": 6028,
      "name": "invalidVaultUsduTokenAccount",
      "msg": "Invalid vault usdu token account"
    },
    {
      "code": 6029,
      "name": "invalidVaultSusduTokenAccount",
      "msg": "Invalid vault susdu token account"
    },
    {
      "code": 6030,
      "name": "vaultUsduTokenAccountAlreadyInitialized",
      "msg": "Vault usdu token account already initialized"
    },
    {
      "code": 6031,
      "name": "vaultSusduTokenAccountAlreadyInitialized",
      "msg": "Vault susdu token account already initialized"
    },
    {
      "code": 6032,
      "name": "vaultStakePoolUsduTokenAccountAlreadyInitialized",
      "msg": "Vault stake pool usdu token account already initialized"
    },
    {
      "code": 6033,
      "name": "vaultSiloUsduTokenAccountAlreadyInitialized",
      "msg": "Vault silo usdu token account already initialized"
    },
    {
      "code": 6034,
      "name": "invalidReceiverUsduTokenAccount",
      "msg": "Invalid receiver usdu token account"
    },
    {
      "code": 6035,
      "name": "invalidRemainingAccounts",
      "msg": "Invalid remaining accounts"
    },
    {
      "code": 6036,
      "name": "invalidCooldownOwner",
      "msg": "Invalid cooldown owner"
    },
    {
      "code": 6037,
      "name": "invalidCooldownUnderlyingTokenAccount",
      "msg": "Invalid cooldown underlying token account"
    },
    {
      "code": 6038,
      "name": "invalidCooldownUnderlyingTokenMint",
      "msg": "Invalid cooldown underlying token mint"
    },
    {
      "code": 6039,
      "name": "cooldownNotInitialized",
      "msg": "Cooldown not initialized"
    },
    {
      "code": 6040,
      "name": "cooldownActive",
      "msg": "Cooldown active"
    },
    {
      "code": 6041,
      "name": "cooldownDurationTooShort",
      "msg": "Cooldown duration too short"
    },
    {
      "code": 6042,
      "name": "cooldownDurationTooLong",
      "msg": "Cooldown duration too long"
    },
    {
      "code": 6043,
      "name": "amountMustBeGreaterThanZero",
      "msg": "Amount must be greater than zero"
    },
    {
      "code": 6044,
      "name": "insufficientUsdu",
      "msg": "Insufficient usdu"
    },
    {
      "code": 6045,
      "name": "insufficientUsduSupply",
      "msg": "Insufficient usdu supply"
    },
    {
      "code": 6046,
      "name": "insufficientUsduBalance",
      "msg": "Insufficient usdu balance"
    },
    {
      "code": 6047,
      "name": "insufficientUnvestedUsdu",
      "msg": "Insufficient unvested usdu"
    },
    {
      "code": 6048,
      "name": "invalidStakeUsduAmount",
      "msg": "Invalid stake usdu amount"
    },
    {
      "code": 6049,
      "name": "invalidPreviewRedeemUsduAmount",
      "msg": "Invalid preview redeem usdu amount"
    },
    {
      "code": 6050,
      "name": "insufficientVaultUsdu",
      "msg": "Insufficient vault usdu"
    },
    {
      "code": 6051,
      "name": "insufficientStakePoolUsdu",
      "msg": "Insufficient stake pool usdu"
    },
    {
      "code": 6052,
      "name": "insufficientSiloUsdu",
      "msg": "Insufficient silo usdu"
    },
    {
      "code": 6053,
      "name": "insufficientUsduInSilo",
      "msg": "Insufficient usdu in silo for cooldown withdrawals"
    },
    {
      "code": 6054,
      "name": "insufficientUsduForCooldowns",
      "msg": "Insufficient usdu to cover all active cooldowns"
    },
    {
      "code": 6055,
      "name": "stillVesting",
      "msg": "Still vesting"
    },
    {
      "code": 6056,
      "name": "insufficientSusdu",
      "msg": "Insufficient susdu"
    },
    {
      "code": 6057,
      "name": "insufficientVaultSusdu",
      "msg": "Insufficient vault susdu"
    },
    {
      "code": 6058,
      "name": "susduTotalSupplyTooLow",
      "msg": "Susdu total supply too low"
    },
    {
      "code": 6059,
      "name": "invalidUnstakeSusduAmount",
      "msg": "Invalid unstake susdu amount"
    },
    {
      "code": 6060,
      "name": "invalidPreviewDepositSusduAmount",
      "msg": "Invalid preview deposit susdu amount"
    },
    {
      "code": 6061,
      "name": "invalidLockedSusduTokenAccountOwner",
      "msg": "Invalid locked susdu token account owner"
    },
    {
      "code": 6062,
      "name": "invalidLockedSusduTokenAccountAmount",
      "msg": "Invalid locked susdu token account amount"
    },
    {
      "code": 6063,
      "name": "accessRoleNotInitialized",
      "msg": "Access role not initialized"
    },
    {
      "code": 6064,
      "name": "accessRegistryMismatch",
      "msg": "Access registry mismatch"
    },
    {
      "code": 6065,
      "name": "mathOverflow",
      "msg": "Math overflow"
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
            "name": "vaultConfig",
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
            "name": "vaultConfig",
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
      "name": "cooldown",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "cooldownEnd",
            "type": "u64"
          },
          {
            "name": "underlyingTokenAmount",
            "type": "u64"
          },
          {
            "name": "owner",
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
      "name": "cooldownAdjusted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "cooldownDuration",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "cooldownAmountReset",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "newAmount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "cooldownFundsEmergencyWithdrawn",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "cooldownAmountWithdrawn",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositCollateralMintUsduEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "benefactor",
            "type": "pubkey"
          },
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "fund",
            "type": "pubkey"
          },
          {
            "name": "collateralAmount",
            "type": "u64"
          },
          {
            "name": "usduAmount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "emergencyWithdrawal",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "tokenMint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "destination",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "lockedSusduRedistributed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "from",
            "type": "pubkey"
          },
          {
            "name": "to",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "isBurned",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "redeemUsduWithdrawCollateralEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "benefactor",
            "type": "pubkey"
          },
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "fund",
            "type": "pubkey"
          },
          {
            "name": "collateralAmount",
            "type": "u64"
          },
          {
            "name": "usduAmount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "redistributedSusdu",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "authority",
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
            "name": "timestamp",
            "type": "u64"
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
      "name": "usduConfig",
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
            "name": "usduToken",
            "type": "pubkey"
          },
          {
            "name": "usduTokenBump",
            "type": "u8"
          },
          {
            "name": "isUsduTokenInitialized",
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
      "name": "usduRewardDistributed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "distributor",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "totalStakedUsduSupply",
            "type": "u128"
          },
          {
            "name": "timestamp",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "usduWithdrawn",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "caller",
            "type": "pubkey"
          },
          {
            "name": "receiver",
            "type": "pubkey"
          },
          {
            "name": "usduAmount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "vaultConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "isInitialized",
            "type": "bool"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          },
          {
            "name": "usdu",
            "type": "pubkey"
          },
          {
            "name": "susdu",
            "type": "pubkey"
          },
          {
            "name": "accessRegistry",
            "type": "pubkey"
          },
          {
            "name": "totalStakedUsduSupply",
            "type": "u128"
          },
          {
            "name": "totalCooldownUsduAmount",
            "type": "u128"
          },
          {
            "name": "vestingAmount",
            "type": "u128"
          },
          {
            "name": "cooldownDuration",
            "type": "u64"
          },
          {
            "name": "lastDistributionTimestamp",
            "type": "u64"
          },
          {
            "name": "hasInitialDeposit",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "vaultConfigInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultConfig",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "usduToken",
            "type": "pubkey"
          },
          {
            "name": "susduToken",
            "type": "pubkey"
          },
          {
            "name": "accessRegistry",
            "type": "pubkey"
          },
          {
            "name": "cooldownDuration",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "vaultState",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "isInitialized",
            "type": "bool"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "vaultSusduTokenAccountBump",
            "type": "u8"
          },
          {
            "name": "vaultUsduTokenAccountBump",
            "type": "u8"
          },
          {
            "name": "vaultStakePoolUsduTokenAccountBump",
            "type": "u8"
          },
          {
            "name": "vaultSiloUsduTokenAccountBump",
            "type": "u8"
          },
          {
            "name": "vaultSusduTokenAccount",
            "type": "pubkey"
          },
          {
            "name": "vaultUsduTokenAccount",
            "type": "pubkey"
          },
          {
            "name": "vaultStakePoolUsduTokenAccount",
            "type": "pubkey"
          },
          {
            "name": "vaultSiloUsduTokenAccount",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "vaultStateInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultState",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "vaultTokenAccountInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vaultState",
            "type": "pubkey"
          },
          {
            "name": "tokenAccount",
            "type": "pubkey"
          }
        ]
      }
    }
  ],
  "constants": [
    {
      "name": "defaultCooldownDuration",
      "type": "u64",
      "value": "604800"
    },
    {
      "name": "initialDepositAmount",
      "type": "u64",
      "value": "1000000000"
    },
    {
      "name": "maxCooldownDuration",
      "type": "u64",
      "value": "2592000"
    },
    {
      "name": "minCooldownDuration",
      "type": "u64",
      "value": "0"
    },
    {
      "name": "minShares",
      "type": "u128",
      "value": "1000000"
    },
    {
      "name": "vaultConfigSeed",
      "type": "string",
      "value": "\"vault-config\""
    },
    {
      "name": "vaultCooldownSeed",
      "type": "string",
      "value": "\"vault-cooldown\""
    },
    {
      "name": "vaultSiloUsduTokenAccountSeed",
      "type": "string",
      "value": "\"vault-silo-usdu\""
    },
    {
      "name": "vaultStakePoolUsduTokenAccountSeed",
      "type": "string",
      "value": "\"vault-stake-pool-usdu\""
    },
    {
      "name": "vaultStateSeed",
      "type": "string",
      "value": "\"vault-state\""
    },
    {
      "name": "vaultSusduTokenAccountSeed",
      "type": "string",
      "value": "\"vault-susdu-token-approval\""
    },
    {
      "name": "vaultUsduTokenAccountSeed",
      "type": "string",
      "value": "\"vault-usdu-approval\""
    },
    {
      "name": "vestingPeriod",
      "type": "u64",
      "value": "28800"
    }
  ]
};

