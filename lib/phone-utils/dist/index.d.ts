/**
 * Canonical Pakistani mobile phone number utilities.
 *
 * This is a pure, dependency-free module importable by any package —
 * including the API server — without pulling in React or browser APIs.
 *
 * The same logic is re-exported by @workspace/auth-utils for frontend packages.
 */
/**
 * Normalizes a Pakistani mobile number to 10-digit bare format: `3xxxxxxxxx`
 * (no leading zero, no country code).
 *
 * Accepts all common formats:
 *   - 03001234567   (local with zero)
 *   - 3001234567    (bare 10-digit)
 *   - +923001234567 (E.164)
 *   - 923001234567  (country code without +)
 */
export declare function canonicalizePhone(raw: string): string;
/**
 * Returns the number in local `03xxxxxxxxx` format (with leading zero)
 * suitable for SMS gateway calls.
 */
export declare function formatPhoneForApi(localDigits: string): string;
/** Returns true iff the input normalizes to a valid 10-digit Pakistani mobile. */
export declare function isValidPhone(phone: string): boolean;
//# sourceMappingURL=index.d.ts.map