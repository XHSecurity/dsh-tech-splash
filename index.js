/**
 * Host half of the tech splash bundle.
 *
 * The startup screen is pure browser UI, so the Host half has nothing to run:
 * `apply` intentionally stays empty. The Client module (`./client.js`) owns the
 * rendering, the locale dictionaries and the boot sequence.
 */
export function apply() {}
