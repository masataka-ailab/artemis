import { NODE_TYPES } from '@artemis/shared';
import { LLMNode } from './LLMNode';
import { TextInputNode } from './TextInputNode';
import { TextOutputNode } from './TextOutputNode';
import { ConditionalNode } from './ConditionalNode';
import { TemplateNode } from './TemplateNode';

// React FlowのnodeTypesマッピング — ノードタイプ定数とReactコンポーネントの対応
export const nodeTypes = {
  [NODE_TYPES.LLM]: LLMNode,
  [NODE_TYPES.TEXT_INPUT]: TextInputNode,
  [NODE_TYPES.TEXT_OUTPUT]: TextOutputNode,
  [NODE_TYPES.CONDITIONAL]: ConditionalNode,
  [NODE_TYPES.TEMPLATE]: TemplateNode,
} as const;
