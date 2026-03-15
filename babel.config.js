// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
// };
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@api': './src/api',
          '@config': './src/config',
          '@store': './src/store',
          '@modules': './src/modules',
          '@components': './src/components',
          '@services': './src/services',
          '@utils': './src/utils',
          '@theme': './src/theme',
          '@hooks': './src/hooks',
          '@mainNavigator': './src/mainNavigator'
        },
      },
    ],
  ],
};