'use strict';

const ERROR_CODE = 'WALLET_CRYPTO_AND_LEDGER_NOT_IMPLEMENTED';

function unavailable() {
  const error = new Error(
    'کیف ثریا هنوز امضای رمزنگاری‌شده، مدیریت امن کلید و دفترکل پایدار ندارد؛ عملیات کیف عمداً غیرفعال است.'
  );
  error.code = ERROR_CODE;
  throw error;
}

// Never derive a wallet address by hashing a random private string.
// A production wallet must use a reviewed curve/key library, local signing,
// encrypted backup/recovery, and a chain-specific address derivation.
function generateWallet() {
  return unavailable();
}

// The previous in-memory balance/history model was not a ledger and could
// fabricate or lose balances on restart. Keep this constructor fail-closed.
class SurayaWallet {
  constructor() {
    return unavailable();
  }
}

module.exports = {
  ERROR_CODE,
  generateWallet,
  SurayaWallet
};
