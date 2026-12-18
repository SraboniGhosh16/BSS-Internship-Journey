const path = require('path');
const CleanPlugin = require('clean-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/app.js',
  output: {
    filename: 'app.js',
    path: path.resolve(__dirname, 'assets', 'scripts'),
    publicPath: '/assets/scripts/'
  },
  devtool: 'eval-cheap-source-map',
  //   devtool: 'cheap-module-eval-source-map',
  // devServer: {
  //   contentBase: './'
  // }
  devServer: {
    static: {
        directory: path.resolve(__dirname)
    },
    devMiddleware: {
        publicPath: '/assets/scripts/'
    },
    open: true
  },
  module: {
  rules: [
    {
      test: /\.(?:js|mjs|cjs)$/,
      exclude: /node_modules/,
      use: {
        loader: 'babel-loader',
        options: {
          targets: "defaults",
          presets: [
            ['@babel/preset-env']
          ]
        }
      }
    }
  ]
},
  plugins: [
    new CleanPlugin.CleanWebpackPlugin()
  ]
};