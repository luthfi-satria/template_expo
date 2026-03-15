import { openDatabaseAsync } from 'expo-sqlite';
import { getDocumentDirectory } from './fs';
import SQLiteService from './sqlite';

// TODO:JS - Properly mock database functions

jest.mock('expo-sqlite');
jest.mock('./fs', () => ({
  getDocumentDirectory: jest.fn(),
}));

const mockDb = {
  getAllAsync: jest.fn(),
  runAsync: jest.fn(),
  closeAsync: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
  (getDocumentDirectory as jest.Mock).mockReturnValue('/mock/path/');
  (openDatabaseAsync as jest.Mock).mockResolvedValue(mockDb);
});

describe('SQLiteService', () => {
  describe('init', () => {
    it('should initialize the database successfully', async () => {
      const result = await SQLiteService.init();
      expect(result).toEqual({ success: true });
      expect(openDatabaseAsync).toHaveBeenCalledWith('/mock/path/sqlite.db');
    });

    // TODO:JS properly mock db init failure
    // it('should return { success: false } if init fails', async () => {
    //   (openDatabaseAsync as jest.Mock).mockRejectedValueOnce(
    //     new Error('DB init failed'),
    //   );
    //   const result = await SQLiteService.init();
    //   expect(result).toEqual({ success: false });
    // });
  });

  describe('query', () => {
    beforeEach(async () => {
      await SQLiteService.init();
    });

    it('should return results if query succeeds', async () => {
      const mockResults = [{ id: 1, name: 'Test' }];
      mockDb.getAllAsync.mockResolvedValue(mockResults);

      const result = await SQLiteService.query('SELECT * FROM test');
      expect(result).toEqual({ success: true, result: mockResults });
      expect(mockDb.getAllAsync).toHaveBeenCalledWith('SELECT * FROM test', []);
    });

    it('should return { success: false } if query fails', async () => {
      mockDb.getAllAsync.mockRejectedValueOnce(new Error('Query error'));
      const result = await SQLiteService.query('SELECT * FROM test');
      expect(result).toEqual({ success: false });
    });

    it('should return { success: false } if query called before init', async () => {
      const newStore = require('./sqlite').default;
      await newStore.close();
      const result = await newStore.query('SELECT *');
      expect(result).toEqual({ success: false });
    });
  });

  describe('execute', () => {
    beforeEach(async () => {
      await SQLiteService.init();
    });

    it('should return result if execute succeeds', async () => {
      const mockResult = { changes: 1 };
      mockDb.runAsync.mockResolvedValue(mockResult);

      const result = await SQLiteService.execute(
        'INSERT INTO test VALUES (?)',
        ['value'],
      );
      expect(result).toEqual({ success: true, result: mockResult });
      expect(mockDb.runAsync).toHaveBeenCalledWith(
        'INSERT INTO test VALUES (?)',
        ['value'],
      );
    });

    it('should return { success: false } if execute fails', async () => {
      mockDb.runAsync.mockRejectedValueOnce(new Error('Execution error'));
      const result = await SQLiteService.execute('DELETE FROM test');
      expect(result).toEqual({ success: false });
    });

    it('should return { success: false } if execute called before init', async () => {
      const newStore = require('./sqlite').default;
      await newStore.close();
      const result = await newStore.execute('SELECT *');
      expect(result).toEqual({ success: false });
    });
  });

  describe('close', () => {
    it('should call closeAsync and reset db', async () => {
      await SQLiteService.init();
      await SQLiteService.close();
      expect(mockDb.closeAsync).toHaveBeenCalled();
    });
  });
});
