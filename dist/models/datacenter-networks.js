// Pure model for Kurose & Ross 6.6 — Data Center Networking

export function evaluateDataCenter(topology = 'clos', linkGbps = 10, racks = 8) {
  const bw = Math.max(1, Number(linkGbps) || 10);
  const r = Math.max(4, Math.min(32, Math.round(Number(racks) || 8)));
  const isClos = topology === 'clos';
  const parallelPaths = isClos ? 4 : 1;
  const bisectionGbps = isClos ? Math.round((r / 2) * bw) : bw;
  const oversubscription = isClos ? '1 : 1' : `${Math.round(r / 2)} : 1`;
  return { topology: isClos ? 'clos' : 'tree', linkGbps: bw, racks: r, parallelPaths, bisectionGbps, oversubscription };
}
