const mongoose = require('mongoose');

function normalize(value) {
  if (value == null) return value;
  if (value instanceof mongoose.Types.ObjectId) return value.toString();
  if (value instanceof Date) return value;
  if (Array.isArray(value)) return value.map(normalize);

  if (typeof value === 'object') {
    if (value._id) {
      value.id = value._id.toString();
      delete value._id;
    }
    delete value.password;
    delete value.__v;

    Object.keys(value).forEach((key) => {
      value[key] = normalize(value[key]);
    });
  }

  return value;
}

/**
 * Every JSON response uses `id` and never `_id` or `password`.
 */
function toJSONPlugin(schema) {
  schema.set('toJSON', {
    versionKey: false,
    transform(_doc, ret) {
      return normalize(ret);
    },
  });
}

module.exports = toJSONPlugin;
