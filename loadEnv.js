const fs = require('fs');
const path = require('path');

/**
 * Loads environment variables from the repository root .env file (and optional local .env)
 * using Node's built-in process.loadEnvFile when available.
 */
function loadEnv(localDir) {
    if (typeof process.loadEnvFile !== 'function') {
        return;
    }
    const candidates = [path.join(__dirname, '.env')];
    if (localDir) {
        candidates.push(path.join(localDir, '.env'));
    }
    for (const envPath of candidates) {
        if (fs.existsSync(envPath)) {
            process.loadEnvFile(envPath);
        }
    }
}

module.exports = loadEnv;
