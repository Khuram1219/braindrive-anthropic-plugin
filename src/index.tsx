import React from "react";
import ComponentClaudeKeys from "./ComponentClaudeKeys";
import { ComponentClaudeKeysProps } from "./types";

// Export the main component
export default ComponentClaudeKeys;

// Export types for external use
export type { ComponentClaudeKeysProps };

// Export a factory function for dynamic loading
export const createClaudeKeysComponent = (props: ComponentClaudeKeysProps) => {
	return React.createElement(ComponentClaudeKeys, props);
};

// Export a default configuration
export const defaultClaudeConfig = {
	title: "Claude API Keys",
	description: "Manage your Claude API keys securely",
	config: {
		showAdvancedOptions: false,
		enableKeyValidation: true,
	},
};

// Export component metadata
export const componentMetadata = {
	name: "ComponentClaudeKeys",
	displayName: "Claude API Keys",
	description:
		"Configure Claude API key for accessing Anthropic's Claude AI models",
	version: "1.0.0",
	category: "AI Settings",
	icon: "Key",
	tags: ["claude", "anthropic", "api-keys", "ai-settings"],
	author: "BrainDrive",
	compatibility: "1.0.0",
	requiredServices: ["api", "theme", "settings"],
	optionalServices: ["event", "pageContext"],
	configFields: {
		title: {
			type: "text",
			description: "Component title",
			default: "Claude API Keys",
		},
		description: {
			type: "text",
			description: "Component description",
			default: "Manage your Claude API keys securely",
		},
		showAdvancedOptions: {
			type: "boolean",
			description: "Show advanced configuration options",
			default: false,
		},
		enableKeyValidation: {
			type: "boolean",
			description: "Enable API key validation on save",
			default: true,
		},
	},
};
