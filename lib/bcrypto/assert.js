/*!
 * assert.js - assert for bcrypto
 * Copyright (c) 2020, Christopher Jeffrey (MIT License).
 * Modified to ES syntax by Olav (hansekontor), 2025
 * https://github.com/bcoin-org/bcrypto
 */

'use strict';

/*
 * Assert
 */

export default function assert(val, msg) {
  if (!val) {
    const err = new Error(msg || 'Assertion failed');

    if (Error.captureStackTrace)
      Error.captureStackTrace(err, assert);

    throw err;
  }
}