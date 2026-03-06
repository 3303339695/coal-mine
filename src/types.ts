export type ViewType = 'chat' | 'settings' | 'console' | 'characters' | 'worldbooks' | 'features' | 'presets';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
  timestamp: number;
}

export interface AppState {
  view: ViewType;
  leftSidebarOpen: boolean;
  rightSidebarOpen: boolean;
}

export interface AiParams {
  contextLength: number;
  maxResponseLength: number;
  streaming: boolean;
  temperature: number;
  frequencyPenalty: number;
  presencePenalty: number;
  topP: number;
  activePreset: string;
  seed: number;
  mainPrompt: string;
  auxiliaryPrompt: string;
  globalDirectives: string;
  aiHelpPrompt: string;
  worldInfoTemplate: string;
  scenarioTemplate: string;
  charConfigTemplate: string;
  groupChatAdvancementTemplate: string;
  newChatTemplate: string;
  newGroupChatTemplate: string;
  newExampleChatTemplate: string;
  continueTemplate: string;
  emptyMessageTemplate: string;
  worldInfo: string;
  scenario: string;
  charName: string;
  charPersonality: string;
  enableFunctionCalling: boolean;
  sendInlineMedia: boolean;
  imageQuality: 'low' | 'medium' | 'high';
  inferenceStrength: 'auto' | 'low' | 'medium' | 'high';
  verbosity: 'auto' | 'concise' | 'detailed';
  logitBias: { token: string, strength: number, enabled: boolean }[];
  promptSnippets: { name: string, content: string, enabled: boolean }[];
}

export const defaultAiParams: AiParams = {
  contextLength: 200000,
  maxResponseLength: 20000,
  streaming: true,
  temperature: 1.00,
  frequencyPenalty: 0.00,
  presencePenalty: 0.00,
  topP: 1.00,
  activePreset: '（无）',
  seed: -1,
  mainPrompt: '',
  auxiliaryPrompt: '',
  globalDirectives: '',
  aiHelpPrompt: '[模仿 {{user}} 的语气和风格，为 {{user}} 编写下一条回复。]',
  worldInfoTemplate: '{0}',
  scenarioTemplate: '[Circumstances and context of the dialogue: {{scenario}}]',
  charConfigTemplate: "[{{char}}'s personality: {{personality}}]",
  groupChatAdvancementTemplate: '[Write the next reply only as {{char}}.]',
  newChatTemplate: '---',
  newGroupChatTemplate: '---',
  newExampleChatTemplate: '[Example Chat]',
  continueTemplate: '[Continue the following message. Do not include ANY parts of the original message. Use capitalization and punctuation as if your reply is a part of the original message: {{lastChatMessage}}]',
  emptyMessageTemplate: '---',
  worldInfo: '',
  scenario: '',
  charName: 'Nexus',
  charPersonality: '一个高级 AI 助手，具备深度思考能力。',
  enableFunctionCalling: true,
  sendInlineMedia: true,
  imageQuality: 'high',
  inferenceStrength: 'auto',
  verbosity: 'auto',
  logitBias: [],
  promptSnippets: [],
};
