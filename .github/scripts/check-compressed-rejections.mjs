import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { verify_compressed } from '../../verifier/pkg/sp1_wasm_verifier.js';

const fixture = JSON.parse(readFileSync('../json/fibonacci_compressed_proof.json', 'utf8'));
const proof = Buffer.from(fixture.proof, 'hex');
const publicValues = Buffer.from(fixture.public_inputs, 'hex');
const key = Buffer.from(fixture.vkey_hash, 'hex');
assert.equal(verify_compressed(proof, publicValues, key), true);

const wrongValues = Buffer.from(publicValues);
wrongValues[4] ^= 1;
assert.equal(verify_compressed(proof, wrongValues, key), false);

const wrongKey = Buffer.from(key);
wrongKey[0] ^= 1;
assert.equal(verify_compressed(proof, publicValues, wrongKey), false);
console.log('Wasm rejected the wrong program key and altered public values.');
