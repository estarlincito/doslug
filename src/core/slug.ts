/**
 * Converts a string into a URL-friendly slug.
 *
 * This function normalizes the string by:
 * - Removing accents and diacritics.
 * - Converting to lowercase.
 * - Replacing spaces with hyphens.
 * - Removing all non-alphanumeric characters except hyphens.
 * - Collapsing multiple hyphens into one.
 * - Trimming hyphens from the start and end.
 *
 * @param {string} str - The input string to be converted into a slug.
 * @returns {string} The slugified string, or a default slug if the result is empty.
 * @throws {Error} If the input is not a string.
 *
 * @example
 * doSlug('  Héllo Wörld!!!  ');
 * // Returns: "hello-world"
 * doSlug('');
 * // Returns: "default-slug"
 */
export const doSlug = (str: string): string => {
  if (typeof str !== 'string') {
    throw new TypeError('Input must be a string');
  }

  const result = str
    .normalize('NFD') // Remove accents
    .replace(/[\u0300-\u036f]/g, '') // Strip diacritics
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with dashes
    .replace(/[^a-z0-9-]/g, '') // Remove special characters
    .replace(/-+/g, '-') // Collapse multiple dashes
    .replace(/^-+|-+$/g, ''); // Trim leading/trailing dashes

  return result || 'default-slug'; // Fallback for empty results
};
