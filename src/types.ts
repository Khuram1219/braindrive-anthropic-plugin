// Claude API Keys Component - Core type definitions for BrainDrive plugins

// Service interfaces - these match the BrainDrive service contracts
export interface ApiService {
	get: (url: string, options?: any) => Promise<ApiResponse>;
	post: (url: string, data: any, options?: any) => Promise<ApiResponse>;
	put: (url: string, data: any, options?: any) => Promise<ApiResponse>;
	delete: (url: string, options?: any) => Promise<ApiResponse>;
	postStreaming?: (
		url: string,
		data: any,
		onChunk: (chunk: string) => void,
		options?: any
	) => Promise<ApiResponse>;
}

export interface EventService {
	sendMessage: (target: string, message: any, options?: any) => void;
	subscribeToMessages: (
		target: string,
		callback: (message: any) => void
	) => void;
	unsubscribeFromMessages: (
		target: string,
		callback: (message: any) => void
	) => void;
}

export interface ThemeService {
	getCurrentTheme: () => string;
	setTheme: (theme: string) => void;
	toggleTheme: () => void;
	addThemeChangeListener: (callback: (theme: string) => void) => void;
	removeThemeChangeListener: (callback: (theme: string) => void) => void;
}

export interface SettingsService {
	get: (key: string) => any;
	set: (key: string, value: any) => Promise<void>;
	getSetting?: (id: string) => Promise<any>;
	setSetting?: (id: string, value: any) => Promise<any>;
	getSettingDefinitions?: () => Promise<any>;
}

export interface PageContextService {
	getCurrentPageContext(): {
		pageId: string;
		pageName: string;
		pageRoute: string;
		isStudioPage: boolean;
	} | null;
	onPageContextChange(callback: (context: any) => void): () => void;
}

// Services container
export interface Services {
	api?: ApiService;
	event?: EventService;
	theme?: ThemeService;
	settings?: SettingsService;
	pageContext?: PageContextService;
}

// API Response interface
export interface ApiResponse {
	data?: any;
	status?: number;
	id?: string;
	[key: string]: any;
}

// Claude API Keys Component specific types
export interface ComponentClaudeKeysProps {
	moduleId?: string;
	pluginId?: string;
	instanceId?: string;
	services: Services;
	title?: string;
	description?: string;
	config?: ClaudeConfig;
}

export interface ComponentClaudeKeysState {
	// API Key management
	apiKey: string;
	hasApiKey: boolean;
	keyValid: boolean;
	maskedKey: string | null;
	lastUpdated: string | null;
	settingId: string | null;
	currentUserId: string | null;

	// UI state
	isLoading: boolean;
	isKeyVisible: boolean;
	isRemoving: boolean;
	showRemoveConfirm: boolean;
	isUpdating: boolean; // New property to track update mode

	// Error handling
	error: string;
	success: string | null;
	lastError: ErrorInfo | null;
	retryAvailable: boolean;

	// Theme
	currentTheme: string;

	// Initialization
	isInitializing: boolean;
}

// Claude configuration interface
export interface ClaudeConfig {
	refreshInterval?: number;
	showAdvancedOptions?: boolean;
	enableKeyValidation?: boolean;
	customSetting?: string;
}

// Claude API key data interface
export interface ClaudeApiKeyData {
	api_key: string;
	_has_key?: boolean;
	_key_valid?: boolean;
}

// Claude settings instance interface
export interface ClaudeSettingsInstance {
	id: string;
	name: string;
	definition_id: string;
	scope: string;
	user_id: string;
	value: string;
	created_at: string;
	updated_at: string;
}

// Claude model information interface
export interface ClaudeModel {
	id: string;
	name: string;
	provider: string;
	description?: string;
	context_length?: number;
	pricing?: {
		prompt: string;
		completion: string;
	};
}

// Claude provider information interface
export interface ClaudeProvider {
	id: string;
	name: string;
	description?: string;
	models: ClaudeModel[];
}

// Error information interface
export interface ErrorInfo {
	message: string;
	code?: string;
	details?: any;
	timestamp: string;
	stack?: string;
}
