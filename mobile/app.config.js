module.exports = ({ config }) => {
  const plugins = (config.plugins ?? []).filter((plugin) => {
    const name = Array.isArray(plugin) ? plugin[0] : plugin;
    return name !== 'expo-router' && name !== 'expo-splash-screen';
  });

  return {
    ...config,
    scheme: config.scheme ?? 'appmovil',
    icon: './assets/images/icon.png',
    plugins: [
      ...plugins,
      'expo-router',
      ['expo-splash-screen', {
        backgroundColor: '#208AEF',
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      }],
    ],
    experiments: { ...config.experiments, typedRoutes: true },
  };
};
