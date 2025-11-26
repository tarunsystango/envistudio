// webpack.config.js
const path = require('path');

module.exports = {
  entry: './assets/js/main.js',      // change if your entry is elsewhere
  mode: 'development',                // overridden by CLI flags
  output: {
    path: path.resolve(__dirname, 'assets/dist'),
    filename: 'theme.js',            // e.g. assets/dist/bundle.js
    publicPath: '/assets/dist/'
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',    // optional; add if you use modern JS and need transpiling
        }
      }
    ]
  }
};
