/**
 * Server-side toolkit management
 * Handles toolkit configurations and system prompts
 */

export interface Toolkit {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  enabled: boolean;
}

// Available toolkits configuration
const toolkitsConfig: Record<string, Toolkit> = {
  'web-search': {
    id: 'web-search',
    name: 'Web Search',
    description: 'Search the web for current information and news',
    systemPrompt: `You have access to web search capabilities. Use them to find current information, news, and specific website content. Always provide source links with your responses.`,
    enabled: true,
  },
  'image-generation': {
    id: 'image-generation',
    name: 'Image Generation',
    description: 'Generate images based on text prompts',
    systemPrompt: `You can generate images based on user prompts. The generated images will be displayed automatically above your text response.`,
    enabled: true,
  },
  'memory': {
    id: 'memory',
    name: 'Memory',
    description: 'Create and manage memory items like code snippets and documents',
    systemPrompt: `You can create interactive memory items including code snippets, HTML pages, markdown documents, and text files. These will be stored and can be referenced later.`,
    enabled: true,
  },
};

/**
 * Get a server-side toolkit by ID
 * @param id - The toolkit ID
 * @returns The toolkit configuration
 */
export function getServerToolkit(id: string): Toolkit {
  const toolkit = toolkitsConfig[id];
  if (!toolkit) {
    throw new Error(`Toolkit not found: ${id}`);
  }
  return toolkit;
}

/**
 * Get all available toolkits
 * @returns Array of all toolkit configurations
 */
export function getAllToolkits(): Toolkit[] {
  return Object.values(toolkitsConfig);
}

/**
 * Get enabled toolkits only
 * @returns Array of enabled toolkit configurations
 */
export function getEnabledToolkits(): Toolkit[] {
  return Object.values(toolkitsConfig).filter(toolkit => toolkit.enabled);
}

/**
 * Check if a toolkit is available
 * @param id - The toolkit ID
 * @returns Whether the toolkit exists and is enabled
 */
export function isToolkitAvailable(id: string): boolean {
  const toolkit = toolkitsConfig[id];
  return toolkit ? toolkit.enabled : false;
}
