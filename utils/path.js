import path from "path";



export const buildPath = (folderName, fileName) => {
    return path.join(process.cwd(), folderName, fileName);
};