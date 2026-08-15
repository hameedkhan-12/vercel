import fs from "fs";
import path from "path";
const MAX = 9;
export const generate = () => {
  const values = "abcdefghijklmnopqrstuvwxyz1234567890";
  let id = "";
  for (let i = 0; i < MAX; i++) {
    id += values[Math.floor(Math.random() * values.length)];
  }
  return id;
};

export const getAllFiles = (folderPath: string) => {
  let response: string[] = [];

  const allFilesAndFolders = fs.readdirSync(folderPath);

  allFilesAndFolders.forEach((file) => {
    const fullFilePath = path.join(folderPath, file);
    if (fs.statSync(fullFilePath).isDirectory()) {
      response = response.concat(getAllFiles(fullFilePath));
    } else {
      response.push(fullFilePath);
    }
  });
  
  return response;
};
