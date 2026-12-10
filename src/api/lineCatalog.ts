export function createLineCatalog<T extends { id: number; code: string }>(
  fetchLines: () => Promise<T[]>,
) {
  type Key = string | number;
  let snapshot = new Map<Key, T>();
  let loaded = false;
  let pending: Promise<void> | undefined;
  const listeners = new Set<() => void>();
  const checkedMissingKeys = new Set<Key>();

  function refresh() {
    pending ??= fetchLines()
      .then((lines) => {
        const next = new Map<Key, T>();
        for (const line of lines) {
          next.set(line.code, line);
          next.set(line.id, line);
        }
        snapshot = next;
        loaded = true;
        listeners.forEach((listener) => listener());
      })
      .finally(() => {
        pending = undefined;
      });
    return pending;
  }

  function load() {
    return loaded ? Promise.resolve() : refresh();
  }

  async function ensure(key: Key) {
    await load();
    if (snapshot.has(key) || checkedMissingKeys.has(key)) return;
    await refresh();
    if (!snapshot.has(key)) checkedMissingKeys.add(key);
  }

  return {
    load,
    ensure,
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
