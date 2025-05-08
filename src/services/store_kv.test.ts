import storeKV from './store_kv';
import * as fs from './fs';

jest.mock('./fs', () => ({
  writeToFS: jest.fn(),
  readFromFS: jest.fn(),
  getDocumentDirectory: () => '/mockDir/',
}));

describe('storeKV', () => {
  const mockData = {
    name: 'John',
    age: 30,
    isActive: true,
    preferences: { theme: 'dark' },
  };

  beforeEach(async () => {
    await storeKV.clear();
    jest.clearAllMocks();
  });

  test('should load data from file and populate store', async () => {
    (fs.readFromFS as jest.Mock).mockResolvedValue(JSON.stringify(mockData));

    await storeKV.load();

    expect(await storeKV.get('name')).toBe('John');
    expect(await storeKV.get('age')).toBe(30);
    expect(await storeKV.get('preferences')).toEqual({ theme: 'dark' });
  });

  test('should set and get values correctly', async () => {
    await storeKV.set('city', 'Sydney');
    expect(await storeKV.get('city')).toBe('Sydney');
    expect(fs.writeToFS).toHaveBeenCalledWith(
      '/mockDir/storekv.json',
      '{"city":"Sydney"}',
    );
  });

  test('should clear all values and save to file', async () => {
    await storeKV.set('test', 'value');
    await storeKV.clear();

    expect(await storeKV.get('test')).toBeUndefined();
    expect(fs.writeToFS).toHaveBeenCalledWith('/mockDir/storekv.json', '{}');
  });

  test('should save to file immediately when not in bulk mode', async () => {
    await storeKV.set('temp', 'value');
    expect(fs.writeToFS).toHaveBeenCalledWith(
      '/mockDir/storekv.json',
      '{"temp":"value"}',
    );
    expect(fs.writeToFS).toHaveBeenCalledTimes(1);
  });

  test('should not save to file during bulk operations until endBulkSet is called', async () => {
    storeKV.startBulkSet();

    await storeKV.set('key1', 'value1');
    expect(fs.writeToFS).not.toHaveBeenCalled();

    await storeKV.set('key2', 'value2');
    expect(fs.writeToFS).not.toHaveBeenCalled();

    await storeKV.set('key3', 'value3');
    expect(fs.writeToFS).not.toHaveBeenCalled();

    await storeKV.endBulkSet();

    expect(fs.writeToFS).toHaveBeenCalledTimes(1);
    const saved = JSON.parse((fs.writeToFS as jest.Mock).mock.calls[0][1]);
    expect(saved).toEqual({
      key1: 'value1',
      key2: 'value2',
      key3: 'value3',
    });
  });

  test('should handle mixed regular and bulk operations', async () => {
    // Regular set
    await storeKV.set('regular', 'value');
    expect(fs.writeToFS).toHaveBeenCalledTimes(1);

    // Bulk operation
    storeKV.startBulkSet();
    await storeKV.set('bulk1', 'value1');
    await storeKV.set('bulk2', 'value2');
    await storeKV.endBulkSet();

    expect(fs.writeToFS).toHaveBeenCalledTimes(2);

    // Another regular set
    await storeKV.set('another', 'value');
    expect(fs.writeToFS).toHaveBeenCalledTimes(3);

    const final = JSON.parse((fs.writeToFS as jest.Mock).mock.calls[2][1]);
    expect(final).toEqual({
      regular: 'value',
      bulk1: 'value1',
      bulk2: 'value2',
      another: 'value',
    });
  });
});
