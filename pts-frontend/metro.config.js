const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

 /**
+ * Metro configuration
+ * https://facebook.github.io/metro/docs/configuration
  *
+ * @type {import('metro-config').MetroConfig}
  */
const defaults = getDefaultConfig(__dirname);
const config = {
  resolver: {assetExts: [...defaults.resolver.assetExts, 'mp4']},
};
 
module.exports = mergeConfig(getDefaultConfig(__dirname), config);