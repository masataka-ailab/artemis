import { NODE_TYPES, type WorkflowDefinition } from '@artemis/shared';

// サンプルワークフロー: シンプルなテキスト変換
export const simpleTranslation: WorkflowDefinition = {
  nodes: [
    {
      id: 'input-1',
      type: NODE_TYPES.TEXT_INPUT,
      position: { x: 100, y: 200 },
      data: { label: 'テキスト入力', text: 'Hello, world!' },
    },
    {
      id: 'llm-1',
      type: NODE_TYPES.LLM,
      position: { x: 400, y: 200 },
      data: {
        label: 'LLM翻訳',
        model: 'claude-sonnet',
        systemPrompt: '入力されたテキストを日本語に翻訳してください。',
      },
    },
    {
      id: 'output-1',
      type: NODE_TYPES.TEXT_OUTPUT,
      position: { x: 700, y: 200 },
      data: { label: 'テキスト出力' },
    },
  ],
  edges: [
    { id: 'e1-2', source: 'input-1', target: 'llm-1' },
    { id: 'e2-3', source: 'llm-1', target: 'output-1' },
  ],
};

// サンプルワークフロー: 条件分岐付きテキスト処理
export const conditionalWorkflow: WorkflowDefinition = {
  nodes: [
    {
      id: 'input-1',
      type: NODE_TYPES.TEXT_INPUT,
      position: { x: 100, y: 200 },
      data: { label: 'テキスト入力', text: 'yes' },
    },
    {
      id: 'cond-1',
      type: NODE_TYPES.CONDITIONAL,
      position: { x: 400, y: 200 },
      data: {
        label: '条件分岐',
        condition: "output.includes('yes')",
      },
    },
    {
      id: 'template-true',
      type: NODE_TYPES.TEMPLATE,
      position: { x: 700, y: 100 },
      data: { label: '肯定テンプレート', template: '回答は肯定的です: {{text}}' },
    },
    {
      id: 'template-false',
      type: NODE_TYPES.TEMPLATE,
      position: { x: 700, y: 300 },
      data: { label: '否定テンプレート', template: '回答は否定的です: {{text}}' },
    },
    {
      id: 'output-1',
      type: NODE_TYPES.TEXT_OUTPUT,
      position: { x: 1000, y: 200 },
      data: { label: '結果表示' },
    },
  ],
  edges: [
    { id: 'e1-2', source: 'input-1', target: 'cond-1' },
    { id: 'e2-3t', source: 'cond-1', target: 'template-true' },
    { id: 'e2-3f', source: 'cond-1', target: 'template-false' },
    { id: 'e3t-4', source: 'template-true', target: 'output-1' },
    { id: 'e3f-4', source: 'template-false', target: 'output-1' },
  ],
};

// サンプルワークフロー: テンプレート結合
export const templateChain: WorkflowDefinition = {
  nodes: [
    {
      id: 'input-1',
      type: NODE_TYPES.TEXT_INPUT,
      position: { x: 100, y: 200 },
      data: { label: 'ユーザー名', text: 'Artemis' },
    },
    {
      id: 'template-1',
      type: NODE_TYPES.TEMPLATE,
      position: { x: 400, y: 200 },
      data: { label: '挨拶テンプレート', template: 'こんにちは、{{text}}さん！ワークフローへようこそ。' },
    },
    {
      id: 'output-1',
      type: NODE_TYPES.TEXT_OUTPUT,
      position: { x: 700, y: 200 },
      data: { label: '結果表示' },
    },
  ],
  edges: [
    { id: 'e1-2', source: 'input-1', target: 'template-1' },
    { id: 'e2-3', source: 'template-1', target: 'output-1' },
  ],
};
