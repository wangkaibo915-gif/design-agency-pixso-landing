const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  entry: './src/main.js',
  output: { filename: 'app.js', path: path.resolve(__dirname, 'dist'), clean: true },
  module: {
    rules: [{ test: /\.scss$/, use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'] }]
  },
  plugins: [new MiniCssExtractPlugin({ filename: 'app.css' })],
  devServer: { static: { directory: __dirname }, port: 8766, hot: true }
};
