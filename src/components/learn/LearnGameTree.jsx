import { useState } from 'react';
import { motion } from 'framer-motion';
import './LearnGameTree.css';

// Simple Tree Data for "Pick Up Bricks (Starts with 3)"
// State: Count. Moves: -1, -2.
const treeData = {
  id: 'root',
  label: '3 Bricks',
  type: 'P', // Losing for current player
  children: [
    {
      id: 'c1',
      label: 'Take 1 -> 2 Left',
      type: 'N', // Winning for (next) player (which is opponent of root)
      children: [
        {
          id: 'c1-1',
          label: 'Take 1 -> 1 Left',
          type: 'N',
          children: [
             { id: 'c1-1-1', label: 'Take 1 -> 0', type: 'P' } // Node 0 is P (Previous won)
          ]
        },
        {
          id: 'c1-2',
          label: 'Take 2 -> 0 Left',
          type: 'P', // 0 is P
          isWinningMove: true // This is the move the winner takes
        }
      ]
    },
    {
      id: 'c2',
      label: 'Take 2 -> 1 Left',
      type: 'N',
      children: [
        {
          id: 'c2-1',
          label: 'Take 1 -> 0',
          type: 'P',
          isWinningMove: true
        }
      ]
    }
  ]
};

const TreeNode = ({ node, isRoot = false }) => {
  const [expanded, setExpanded] = useState(isRoot);

  return (
    <div className="tree-node-container">
      <div 
        className={`tree-node type-${node.type} ${node.isWinningMove ? 'winning-move' : ''}`}
        onClick={() => setExpanded(!expanded)}
      >
        <span>{node.label}</span>
        <span className="badge">{node.type}</span>
      </div>
      
      {expanded && node.children && (
        <motion.div 
          className="tree-children"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
        >
          {node.children.map(child => (
            <TreeNode key={child.id} node={child} />
          ))}
        </motion.div>
      )}
    </div>
  );
};

const LearnGameTree = () => {
  return (
    <div className="learn-tree-demo">
      <div className="tree-legend">
        <span className="legend-item"><span className="badge P">P</span> Previous (Losing Start)</span>
        <span className="legend-item"><span className="badge N">N</span> Next (Winning Start)</span>
      </div>
      <div className="tree-wrapper">
        <TreeNode node={treeData} isRoot={true} />
      </div>
    </div>
  );
};

export default LearnGameTree;
