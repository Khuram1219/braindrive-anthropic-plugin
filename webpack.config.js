const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const deps = require("./package.json").dependencies;

module.exports = {
	mode: "development",
	entry: "./src/bootstrap",
	output: {
		path: path.resolve(__dirname, "dist"),
		// path: path.resolve(
		// 	__dirname,
		// 	"../../backend/plugins/bf73dcd8262d470db05cc9446e7a2650/bf73dcd8262d470db05cc9446e7a2650_BrainDriveClaude/frontend/dist"
		// ),
		publicPath: "auto",
		clean: true,
		library: {
			type: "var",
			name: "BrainDriveClaude",
		},
	},
	resolve: {
		extensions: [".tsx", ".ts", ".js"],
	},
	module: {
		rules: [
			{
				test: /\.(ts|tsx)$/,
				use: "ts-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.css$/,
				use: ["style-loader", "css-loader", "postcss-loader"],
			},
		],
	},
	plugins: [
		new ModuleFederationPlugin({
			name: "BrainDriveClaude",
			library: { type: "var", name: "BrainDriveClaude" },
			filename: "remoteEntry.js",
			exposes: {
				"./ComponentClaudeKeys": "./src/ComponentClaudeKeys",
			},
			shared: {
				react: {
					singleton: true,
					requiredVersion: deps.react,
					eager: true,
				},
				"react-dom": {
					singleton: true,
					requiredVersion: deps["react-dom"],
					eager: true,
				},
			},
		}),
		new HtmlWebpackPlugin({
			template: "./public/index.html",
		}),
	],
	devServer: {
		port: 9007,
		static: {
			directory: path.join(__dirname, "public"),
		},
		hot: true,
	},
};
