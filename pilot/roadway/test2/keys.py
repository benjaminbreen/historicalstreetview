"""Load API keys from the repo's .env.local into os.environ without printing them."""
import os
for line in open('/Users/benbreen/Code/street-and-lens/.env.local'):
    line = line.strip()
    if line and not line.startswith('#') and '=' in line:
        k, v = line.split('=', 1)
        os.environ[k.strip()] = v.strip().strip('"').strip("'")
# Use Anthropic's public API with the user's own key, not Claude Code's endpoint.
os.environ.pop('ANTHROPIC_BASE_URL', None)
os.environ.pop('ANTHROPIC_AUTH_TOKEN', None)
