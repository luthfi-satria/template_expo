/**
 * store_sql.ts
 *
 * A simple SQLite wrapper using `expo-sqlite` to manage an on-device database with
 * query and execute utilities.
 *
 * --- Example Usage ---
 *
 * import SQLiteService from './sqlite';
 *
 * const exampleFunction = async () => {
 *   const { success: dbReady } = await SQLiteService.init(); // or pass custom db name
 *   if (!dbReady) {
 *     // handle the error here
 *     return;
 *   }
 *
 *   const createTable = await SQLiteService.execute(
 *     'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)',
 *   );
 *
 *   if (!createTable.success) {
 *     // handle the error here
 *     return;
 *   }
 *
 *   await SQLiteService.execute('INSERT INTO users (name) VALUES (?)', ['Alice']);
 *
 *   const usersQuery = await SQLiteService.query<{ id: number; name: string }>('SELECT * FROM users');
 *   if (!usersQuery.success) {
 *     // handle the error here
 *     return;
 *   }
 *   console.log('Users:', usersQuery.result);
 *   await SQLiteService.close();
 * };
 */

import { openDatabaseAsync, SQLiteBindParams, SQLiteDatabase, SQLiteRunResult } from 'expo-sqlite';
import { getDocumentDirectory } from './fs';

const DATABASE_FILE = 'sqlite.db';

const createSQLiteService = () => {
  let db: SQLiteDatabase | null = null;

  const init = async (dbName?: string): Promise<{ success: boolean }> => {
    try {
      const path = `${getDocumentDirectory()}${dbName ? dbName : DATABASE_FILE}`;
      db = await openDatabaseAsync(path);
      return { success: true };
    } catch (error) {
      console.error('Error initializing database:', error);
      return { success: false };
    }
  };

  const query = async <T>(
    sql: string,
    params: SQLiteBindParams = [],
  ): Promise<{ success: true; result: T[] } | { success: false }> => {
    if (!db) {
      console.warn('Database not initialized. Call init() first.');
      return { success: false };
    }
    try {
      const result = await db.getAllAsync<T>(sql, params);
      return { success: true, result };
    } catch (error) {
      console.error('Error running query:', sql, params, error);
      return { success: false };
    }
  };

  const execute = async (
    sql: string,
    params: SQLiteBindParams = [],
  ): Promise<
    { success: true; result: SQLiteRunResult } | { success: false }
  > => {
    if (!db) {
      console.warn('Database not initialized. Call init() first.');

      return { success: false };
    }
    try {
      const result = await db.runAsync(sql, params);
      return { success: true, result };
    } catch (error) {
      console.error('Error executing:', sql, params, error);
      return { success: false };
    }
  };
  const close = async (): Promise<void> => {
    if (db) {
      await db.closeAsync();
      db = null;
    }
  };
  return {
    db,
    init,
    query,
    execute,
    close,
  };
};
const SQLiteService = createSQLiteService();

export default SQLiteService;
