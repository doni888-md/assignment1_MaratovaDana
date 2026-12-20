const FIELDS = ['title', 'artist', 'genre', 'durationSec'];

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';

const rules = {
  title: (v) => isNonEmptyString(v) || 'title must be a non-empty string',
  artist: (v) => isNonEmptyString(v) || 'artist must be a non-empty string',
  genre: (v) => isNonEmptyString(v) || 'genre must be a non-empty string',
  durationSec: (v) => (Number.isInteger(v) && v > 0) || 'durationSec must be a positive integer',
};

function validateSong(body, partial = false) {
  const errors = [];
  const data = {};
  for (const field of FIELDS) {
    const value = body[field];
    if (value === undefined) {
      if (!partial) errors.push(`${field} is required`);
      continue;
    }
    const result = rules[field](value);
    if (result === true) data[field] = value;
    else errors.push(result);
  }
  return { errors, data };
}

module.exports = { validateSong };