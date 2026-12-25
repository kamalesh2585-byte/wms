// supabase.js

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  ?.replace(/\/rest\/v1\/?$/, "")
  .replace(/\/$/, "");

const backendEnabled =
  process.env.NEXT_PUBLIC_SUPABASE_DATA_ENABLED !== "false";

const mockStoreKey = "great-blue-mock-supabase";

const defaultMockStore = {
  inventory: [],
  config: [{ id: 1, config: { TOTAL_SPOTS_IN_WAREHOUSE: 0 } }],
};

const readMockStore = () => {
  if (typeof window === "undefined") return defaultMockStore;
  try {
    return JSON.parse(window.localStorage.getItem(mockStoreKey)) || defaultMockStore;
  } catch {
    return defaultMockStore;
  }
};

const writeMockStore = (store) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(mockStoreKey, JSON.stringify(store));
  }
  return store;
};

const createMockQuery = (table) => {
  let operation = "select";
  let operationData = null;
  const filters = [];
  let rangeArgs = null;
  let sort = null;
  let limitCount = null;

  const query = {
    select: () => query,
    eq: (column, value) => {
      filters.push(["eq", column, value]);
      return query;
    },
    neq: (column, value) => {
      filters.push(["neq", column, value]);
      return query;
    },
    ilike: (column, value) => {
      filters.push(["ilike", column, String(value).replace(/%/g, "")]);
      return query;
    },
    gt: (column, value) => {
      filters.push(["gt", column, value]);
      return query;
    },
    gte: (column, value) => {
      filters.push(["gte", column, value]);
      return query;
    },
    lt: (column, value) => {
      filters.push(["lt", column, value]);
      return query;
    },
    lte: (column, value) => {
      filters.push(["lte", column, value]);
      return query;
    },
    in: (column, values) => {
      filters.push(["in", column, values]);
      return query;
    },
    is: (column, value) => {
      filters.push(["is", column, value]);
      return query;
    },
    like: (column, value) => query.ilike(column, value),
    contains: () => query,
    or: () => query,
    filter: () => query,
    order: (column, options = {}) => {
      sort = { column, ascending: options.ascending !== false };
      return query;
    },
    limit: (count) => {
      limitCount = count;
      return query;
    },
    range: (from, to) => {
      rangeArgs = [from, to];
      return query;
    },
    insert: (rows) => {
      operation = "insert";
      operationData = rows;
      return query;
    },
    upsert: (rows) => {
      operation = "upsert";
      operationData = rows;
      return query;
    },
    update: (values) => {
      operation = "update";
      operationData = values;
      return query;
    },
    delete: () => {
      operation = "delete";
      return query;
    },
    single: () => Promise.resolve({ data: null, error: null }),
    maybeSingle: () => Promise.resolve({ data: null, error: null }),
    then: (resolve, reject) =>
      Promise.resolve(execute()).then(resolve, reject),
  };

  const execute = () => {
    const store = readMockStore();
    const rows = Array.isArray(store[table]) ? store[table] : [];

    const applyFilters = (items) =>
      items.filter((item) =>
        filters.every(([type, column, value]) => {
          const actual = item[column];
          if (type === "eq") return actual === value;
          if (type === "neq") return actual !== value;
          if (type === "gt") return actual > value;
          if (type === "gte") return actual >= value;
          if (type === "lt") return actual < value;
          if (type === "lte") return actual <= value;
          if (type === "in") return value.includes(actual);
          if (type === "is") return value === null ? actual == null : actual === value;
          if (type === "ilike")
            return String(actual || "").toLowerCase().includes(String(value).toLowerCase());
          return true;
        })
      );

    let output = applyFilters(rows);

    if (operation === "insert") {
      const inserted = (operationData || []).map((row, index) => ({
        id: row.id || `mock-${Date.now()}-${index}`,
        ...row,
      }));
      store[table] = [...rows, ...inserted];
      writeMockStore(store);
      return { data: inserted, count: inserted.length, error: null };
    }

    if (operation === "upsert") {
      const upserted = (operationData || []).map((row) => ({
        id: row.id,
        ...row,
      }));
      const existing = rows.filter((row) => !upserted.some((item) => item.id === row.id));
      store[table] = [...existing, ...upserted];
      writeMockStore(store);
      return { data: upserted, count: upserted.length, error: null };
    }

    if (operation === "update") {
      const updated = applyFilters(rows).map((row) => ({ ...row, ...operationData }));
      const updatedIds = new Set(updated.map((row) => row.id));
      store[table] = rows.map((row) => (updatedIds.has(row.id) ? { ...row, ...operationData } : row));
      writeMockStore(store);
      return { data: updated, count: updated.length, error: null };
    }

    if (operation === "delete") {
      const deleted = applyFilters(rows);
      const deletedIds = new Set(deleted.map((row) => row.id));
      store[table] = rows.filter((row) => !deletedIds.has(row.id));
      writeMockStore(store);
      return { data: deleted, count: deleted.length, error: null };
    }

    if (sort) {
      output = [...output].sort((a, b) => {
        if (a[sort.column] === b[sort.column]) return 0;
        return (a[sort.column] > b[sort.column] ? 1 : -1) * (sort.ascending ? 1 : -1);
      });
    }
    if (rangeArgs) output = output.slice(rangeArgs[0], rangeArgs[1] + 1);
    if (limitCount != null) output = output.slice(0, limitCount);
    return { data: output, count: output.length, error: null };
  };

  return query;
};

const mockSupabase = {
  from: (table) => createMockQuery(table),
  rpc: () => Promise.resolve({ data: null, error: null }),
  auth: {
    getUser: () => Promise.resolve({ data: { user: null }, error: null }),
  },
  storage: {
    from: () => ({
      list: () => Promise.resolve({ data: [], error: null }),
      upload: () => Promise.resolve({ data: null, error: null }),
      download: () => Promise.resolve({ data: null, error: null }),
      remove: () => Promise.resolve({ data: null, error: null }),
    }),
  },
};

const supabase =
  backendEnabled && supabaseUrl && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ? createClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    : mockSupabase;

export { supabase };
