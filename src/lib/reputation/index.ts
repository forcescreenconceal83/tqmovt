// free signals: https://194-242-56-10.sslip.io/m/gh
export { submitReceipt, receiptSchema } from './receipt-service';
export { computeReputation, issueCredential } from './attestation-engine';
export { analyzeAgent, detectCircularPayments, detectBurst, calculateBuyerDiversity } from './anti-gaming';
export { sign, verifySignature, signCredential, verifyCredentialSignature, isValidDid, validateReceiptSignatures } from './crypto';
export { computeTrustVector, economicScale, diminishingReturns, recencyDecay, isValidActionCategory, CANONICAL_CATEGORIES, BASE_WEIGHTS } from './trust-engine';
export type { TrustVector, TrustProfile, ActionCategory } from './trust-engine';
export { computeTrustTier, computeCompositeScore, scoreToTier } from './trust-tiers';
export type { TrustTier, TrustTierResult } from './trust-tiers';
export { submitAttestation, getAttestationStatus, getAttestationScore } from './mutual-attestation';
export type { AttestationInput, MutualAttestationStatus } from './mutual-attestation';
export { recordReputationEvent, getReputationEvents, signEvent, verifyEventSignature } from './portable-events';
export type { PortableReputationEvent, RecordEventInput, QueryOpts } from './portable-events';
