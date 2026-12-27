import { describe, expect, it } from 'vitest';
import { Graph } from '../../Graph.js';
import { depthFirstSearch } from './index.js';

describe('depthFirstSearch', () => {
  it('visits zero and empty string source nodes', () => {
    const graph = new Graph<number | string>();
    graph.addEdge(0, 1).addEdge('', 'x');

    expect(depthFirstSearch(graph)).toEqual([1, 0, 'x', '']);
  });

  it('visits descendants of excluded sources without returning the sources', () => {
    const graph = new Graph<number>();
    graph.addEdge(0, 1).addEdge(1, 0);

    expect(
      depthFirstSearch(graph, { sourceNodes: [0], includeSourceNodes: false }),
    ).toEqual([1]);
  });

  it('Should return the nodes connected to the source node with the correct type of edge.', function () {
    const graph = new Graph<string, { type: 'foo' | 'bar' }>();

    graph.addEdge('a', 'b', { props: { type: 'foo' } });
    graph.addEdge('b', 'c', { props: { type: 'bar' } });
    graph.addEdge('b', 'd', { props: { type: 'bar' } });
    graph.addEdge('b', 'e', { props: { type: 'foo' } });

    const nodes = depthFirstSearch(graph, {
      shouldFollow: ({ props }) => props.type === 'foo',
    });

    expect(nodes).toContain('a');
    expect(nodes).toContain('b');
    expect(nodes).toContain('e');
  });

  it('should pass all the expected args to the shouldFollow function', function () {
    expect.hasAssertions();

    const graph = new Graph<string, { type: string }>();

    graph.addEdge('a', 'b', { props: { type: 'foo' } });

    depthFirstSearch(graph, {
      shouldFollow: ({ source, target, props }) => {
        expect(source).toEqual(expect.any(String));
        expect(target).toEqual(expect.any(String));
        expect(props).toEqual({ type: 'foo' });
        return true;
      },
    });
  });
});
