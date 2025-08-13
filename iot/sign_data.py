# sign_data.py - sign reading using eth_account
import sys, json, os
from eth_account import Account
from eth_account.messages import encode_defunct

if __name__ == '__main__':
    reading = json.load(sys.stdin)
    pk = os.environ.get('DEVICE_KEY')
    if not pk:
        print('Set DEVICE_KEY env var to a test private key (0x...)', file=sys.stderr)
        sys.exit(1)
    acct = Account.from_key(pk)
    msg = encode_defunct(text=json.dumps(reading))
    sig = acct.sign_message(msg)
    print(sig.signature.hex())
