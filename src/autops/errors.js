"use strict";

function ok(value) {
  return { ok: true, ...value };
}

function err(code, message, details = {}) {
  return {
    ok: false,
    error: {
      code,
      message,
      ...details
    }
  };
}

module.exports = {
  ok,
  err
};

