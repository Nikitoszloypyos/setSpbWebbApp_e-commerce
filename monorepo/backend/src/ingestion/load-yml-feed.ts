import fsExtra from 'fs-extra';

const { readFile } = fsExtra;

export const loadYmlFeed = async (filePath: string): Promise<string> => {
  return readFile(filePath, 'utf8');
};
