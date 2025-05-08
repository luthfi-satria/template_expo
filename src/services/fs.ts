import * as FileSystem from 'expo-file-system';

const readFromFS = async (fileUri: string) => {
  let result = '';
  try {
    result = await FileSystem.readAsStringAsync(fileUri);
  } catch (error) {
    console.log('Error readFromFS: ', error);
  }
  return result;
};

const writeToFS = async (fileUri: string, content: string) => {
  try {
    await FileSystem.writeAsStringAsync(fileUri, content);
    return true;
  } catch (error) {
    console.log('Error writeToFS: ', error);
    return false;
  }
};

const getDocumentDirectory = () => FileSystem.documentDirectory;

export { getDocumentDirectory, readFromFS, writeToFS };
