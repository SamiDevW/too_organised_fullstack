const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure the backend directory is ignored by the Metro bundler
config.resolver.blacklistRE = /..\/backend\/.*/;

module.exports = config;
