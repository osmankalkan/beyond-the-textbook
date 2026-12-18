// Pure model for Kurose & Ross 5.2 — Routing Algorithms (Link-State Dijkstra & Distance-Vector Bellman-Ford)

// Exact Kurose & Ross 8th Ed. Figure 5.3 / Table 5.1 6-node graph (u, v, w, x, y, z)
export const TEXTBOOK_LS_NODES = ['u', 'v', 'w', 'x', 'y', 'z'];

export const TEXTBOOK_LS_EDGES = [
  ['u', 'v', 2], ['u', 'x', 1], ['u', 'w', 5],
  ['v', 'x', 2], ['v', 'w', 3],
  ['x', 'w', 3], ['x', 'y', 1],
  ['w', 'y', 1], ['w', 'z', 5],
  ['y', 'z', 2]
];

export function runDijkstra(source = 'u', edges = TEXTBOOK_LS_EDGES) {
  const adj = {};
  for (const n of TEXTBOOK_LS_NODES) adj[n] = {};
  for (const [a, b, w] of edges) {
    adj[a][b] = w;
    adj[b][a] = w;
  }

  const dist = {};
  const prev = {};
  for (const n of TEXTBOOK_LS_NODES) {
    dist[n] = n === source ? 0 : Infinity;
    prev[n] = null;
  }

  const visited = [source];
  for (const nb of Object.keys(adj[source])) {
    dist[nb] = adj[source][nb];
    prev[nb] = source;
  }

  const steps = [{
    step: 0,
    added: source,
    visited: [...visited],
    dist: { ...dist },
    prev: { ...prev }
  }];

  while (visited.length < TEXTBOOK_LS_NODES.length) {
    let best = null;
    let bestCost = Infinity;
    for (const n of TEXTBOOK_LS_NODES) {
      if (!visited.includes(n) && dist[n] < bestCost) {
        bestCost = dist[n];
        best = n;
      }
    }
    if (!best) break;
    visited.push(best);
    for (const nb of Object.keys(adj[best])) {
      if (!visited.includes(nb)) {
        const candidate = dist[best] + adj[best][nb];
        if (candidate < dist[nb]) {
          dist[nb] = candidate;
          prev[nb] = best;
        }
      }
    }
    steps.push({
      step: steps.length,
      added: best,
      visited: [...visited],
      dist: { ...dist },
      prev: { ...prev }
    });
  }

  return { source, steps, finalDist: dist, finalPrev: prev };
}

// Kurose & Ross Figure 5.7 — 3-node x-y-z Distance Vector count-to-infinity & Poisoned Reverse
// Initial: c(x,y)=4, c(y,z)=1, c(x,z)=50. Event: c(x,y) changes to newCostXY (e.g. 1 = good news, 60 = bad news)
export function simulateDistanceVector(newCostXY = 60, poisonedReverse = false) {
  const cXZ = 50;
  const cYZ = 1;
  const cXY = Math.max(1, Math.min(100, Math.round(Number(newCostXY) || 60)));

  // Before change (converged with c(x,y)=4): Dy(x)=4 via x, Dz(x)=5 via y
  let dyX = 4;
  let dyNext = 'x';
  let dzX = 5;
  let dzNext = 'y';

  const rounds = [{
    round: 0,
    dyX,
    dyNext,
    dzX,
    dzNext,
    note: { tr: 'Değişim öncesi kararlı durum (c(x,y)=4)', en: 'Converged state before change (c(x,y)=4)' }
  }];

  for (let r = 1; r <= 60; r++) {
    // At odd rounds y recomputes using z's advertised distance to x; at even rounds z recomputes using y's
    const zAdvToY = (poisonedReverse && dzNext === 'y') ? Infinity : dzX;
    const candYDirect = cXY;
    const candYViaZ = cYZ + zAdvToY;
    const nextDyX = Math.min(candYDirect, candYViaZ);
    const nextDyNext = candYDirect <= candYViaZ ? 'x' : 'z';

    const yAdvToZ = (poisonedReverse && nextDyNext === 'z') ? Infinity : nextDyX;
    const candZDirect = cXZ;
    const candZViaY = cYZ + yAdvToZ;
    const nextDzX = Math.min(candZDirect, candZViaY);
    const nextDzNext = candZDirect <= candZViaY ? 'x' : 'y';

    const changed = nextDyX !== dyX || nextDzX !== dzX || nextDyNext !== dyNext || nextDzNext !== dzNext;
    dyX = nextDyX;
    dyNext = nextDyNext;
    dzX = nextDzX;
    dzNext = nextDzNext;

    rounds.push({
      round: r,
      dyX,
      dyNext,
      dzX,
      dzNext
    });
    if (!changed) break;
  }

  return {
    cXY,
    cYZ,
    cXZ,
    poisonedReverse,
    iterations: rounds.length - 1,
    finalDyX: dyX,
    finalDzX: dzX,
    rounds
  };
}
