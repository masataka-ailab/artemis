import { WorkflowCanvas } from '@/components/editor/WorkflowCanvas';

// メインエディタページ
export default function HomePage() {
  return (
    <div className="flex h-screen w-screen">
      <WorkflowCanvas />
    </div>
  );
}
