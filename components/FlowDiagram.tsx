export interface FlowNode {
  title: string;
  caption: string;
}

export default function FlowDiagram({ nodes }: { nodes: FlowNode[] }) {
  return (
    <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
      {nodes.map((node, i) => (
        <div key={node.title} className="flex flex-1 items-center gap-3">
          <div className="flex-1 rounded-card border border-white/15 bg-white/5 p-4">
            <p className="font-semibold text-white">{node.title}</p>
            <p className="mt-1 text-sm text-white/70">{node.caption}</p>
          </div>
          {i < nodes.length - 1 && (
            <>
              <span
                className="hidden flex-shrink-0 text-white/40 lg:inline"
                aria-hidden="true"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
              <span
                className="mx-auto text-white/40 lg:hidden"
                aria-hidden="true"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14" />
                  <path d="m5 12 7 7 7-7" />
                </svg>
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
