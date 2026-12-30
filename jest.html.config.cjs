module.exports = {
  reporters: [
    'default',
    ['jest-html-reporters', {
      publicPath: 'reports',
      filename: 'jest-report.html',
      inlineSource: true,
    }],
  ],
};
