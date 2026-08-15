import { Request, Response, Router } from "express";
import path from "path";
import fs from "fs";
import { generate, getAllFiles } from "../lib/utils";
import { simpleGit } from "simple-git";
const router: Router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const repoUrl = req.body.repoUrl;
    if (!repoUrl) throw new Error("Repo url is required");

    const outputDir = path.join(process.cwd(), "output");
    const id = generate();
    const clonePath = path.join(outputDir, id);

    fs.mkdirSync(clonePath, { recursive: true });
    console.log(`Cloning repo ${repoUrl} to ${clonePath}`);
    await simpleGit().clone(repoUrl, clonePath);

    const files = getAllFiles(clonePath);
    console.log(`Found ${files.length} files`);

    await Promise.all(
      files.map(file => uploadFile)
    )
  } catch (error) {}
});
export default router;
