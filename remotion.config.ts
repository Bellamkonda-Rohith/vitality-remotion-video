import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Low-memory-safe concurrency for local previewing
Config.setConcurrency(2);
