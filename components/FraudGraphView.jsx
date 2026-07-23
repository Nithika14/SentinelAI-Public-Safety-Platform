import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

function FraudGraphView({ connections }) {

  if (!connections) return null;

  const nodes = [];
  const edges = [];

  const added = new Set();

  connections.forEach((item, index) => {

    if (!added.has(item.from)) {
      nodes.push({
        id: item.from,
        data: { label: item.from },
        position: { x: 50, y: index * 120 },
      });

      added.add(item.from);
    }

    if (!added.has(item.to)) {
      nodes.push({
        id: item.to,
        data: { label: item.to },
        position: { x: 350, y: index * 120 },
      });

      added.add(item.to);
    }

    edges.push({
      id: `${item.from}-${item.to}`,
      source: item.from,
      target: item.to,
      animated: true,
    });

  });

  return (
    <div
      style={{
        height: 420,
        background: "#0f172a",
        borderRadius: 10,
      }}
    >
      <ReactFlow nodes={nodes} edges={edges} fitView />
    </div>
  );

}

export default FraudGraphView;