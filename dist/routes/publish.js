"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const simple_git_1 = require("simple-git");
const utils_1 = require("../lib/utils");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const router = (0, express_1.Router)();
router.post("/", async (req, res) => {
    try {
        const repoUrl = req.body.repoUrl;
        console.log("Cloning repo:", repoUrl);
        const id = (0, utils_1.generate)();
        const outputDir = path_1.default.join(process.cwd(), "output");
        const clonePath = path_1.default.join(outputDir, id);
        // Create output directory if it doesn't exist
        if (!fs_1.default.existsSync(outputDir)) {
            fs_1.default.mkdirSync(outputDir, { recursive: true });
        }
        console.log("Clone path:", clonePath);
        await (0, simple_git_1.simpleGit)().clone(repoUrl, clonePath);
        console.log("Clone completed successfully");
        const allFiles = (0, utils_1.getAllFiles)(clonePath);
        console.log("Files found:", allFiles.length);
        res.json({
            id,
        });
    }
    catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: error.message });
    }
});
exports.default = router;
//# sourceMappingURL=publish.js.map