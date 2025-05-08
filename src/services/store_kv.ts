import { getDocumentDirectory, readFromFS, writeToFS } from './fs';
import { JSON_parse, JSON_stringify } from '../utils/converters';

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonObject | JsonArray;
interface JsonObject {
  [key: string]: JsonValue;
}
interface JsonArray extends Array<JsonValue> {}

const createStoreKV = () => {
  const store = new Map<string, JsonValue>();
  const FILE_PATH = getDocumentDirectory() + 'storekv.json';
  let pendingWrite = false;

  const saveToFile = async (): Promise<void> => {
    const json = JSON_stringify(Object.fromEntries(store.entries()));
    await writeToFS(FILE_PATH, json);
    pendingWrite = false;
  };

  const load = async (): Promise<void> => {
    const data = await readFromFS(FILE_PATH);
    const parsed = JSON_parse(data);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed)
    ) {
      for (const [key, value] of Object.entries(parsed)) {
        store.set(key, value);
      }
    }
  };

  const startBulkSet = () => (pendingWrite = true);
  const endBulkSet = async () => {
    pendingWrite = false;
    await saveToFile();
  };

  const set = async (key: string, value: JsonValue): Promise<void> => {
    // Dummy await statement to fulfill lint
    await new Promise((resolve) => resolve(true));

    store.set(key, value);
    if (pendingWrite) return;
    saveToFile();
  };

  const get = async (key: string): Promise<JsonValue | undefined> => {
    // Dummy await statement to fulfill lint
    await new Promise((resolve) => resolve(true));

    return store.get(key);
  };

  const clear = async (): Promise<void> => {
    store.clear();
    await saveToFile();
  };

  return {
    load,
    set,
    get,
    clear,
    keys: () => store.keys(),
    entries: () => store.entries(),
    asMap: () => store,
    startBulkSet,
    endBulkSet,
  };
};

const storeKV = createStoreKV();

export default storeKV;
