import { describe, expect, it } from 'vitest';
import { Graph } from '../Graph.js';
import { cloneGraph } from './cloneGraph.js';

describe('cloneGraph', () => {
  it('preserves a zero edge weight', () => {
    const graph = new Graph();
    graph.addEdge('a', 'b', 0);

    expect(cloneGraph(graph).getEdgeWeight('a', 'b')).toBe(0);
  });

  it('preserves false edge properties', () => {
    const graph = new Graph<string, boolean>();
    graph.addEdge('a', 'b', { props: false });

    expect(cloneGraph(graph).getEdgeProperties('a', 'b')).toBe(false);
  });
});
