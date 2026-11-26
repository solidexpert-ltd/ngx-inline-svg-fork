const path = require('path');
const webpack = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

function root(...args) {
  return path.join(__dirname, ...args);
}

module.exports = {
  entry: [
    root('src/polyfills.ts'),
    root('src/bootstrap.ts')
  ],

  output: {
    path: root('dist'),
    filename: 'js/[name].js',
    publicPath: ''
  },

  resolve: {
    modules: [path.join(__dirname, 'node_modules')],
    extensions: ['.js', '.ts', '.scss', '.html']
  },

  module: {
    rules: [
      {
        test: /\.mjs$/,
        resolve: {
          fullySpecified: false
        }
      },
      {
        test: /\.ts$/,
        exclude: [/node_modules\//],
        loader: 'ts-loader'
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              sourceMap: true,
              importLoaders: 1
            }
          },
          'sass-loader'
        ]
      }
    ]
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: root('public/index.html'),
      inject: true
    }),

    new MiniCssExtractPlugin({
      filename: 'css/[name].css'
    }),

    new CopyWebpackPlugin({
      patterns: [
        {
          from: root('public'),
          globOptions: {
            ignore: ['**/index.html']
          }
        }
      ]
    }),

    new webpack.ContextReplacementPlugin(
      /angular(\\|\/)core(\\|\/)/,
      root('src')
    )
  ],

  devServer: {
    static: root('public')
  }
};
