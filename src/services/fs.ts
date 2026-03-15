import { File, Paths } from 'expo-file-system';

const readFromFS = async (fileUri: string) => {
  let result = '';
  try {
    const file = new File(fileUri);
    result = await file.text();
  } catch (error) {
    console.log('Error readFromFS: ', error);
  }
  return result;
};

const writeToFS = async (fileUri: string, content: string) => {
  try {
    const file = new File(fileUri);
    await file.create({ intermediates: true });
    await file.write(content);
    return true;
  } catch (error) {
    console.log('Error writeToFS: ', error);
    return false;
  }
};

const getDocumentDirectory = () => Paths.document;

export { getDocumentDirectory, readFromFS, writeToFS };
