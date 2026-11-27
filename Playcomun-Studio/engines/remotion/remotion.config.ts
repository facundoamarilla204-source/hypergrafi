import { Config } from "@remotion/cli/config";

Config.setPublicDir("../../assets");
Config.setVideoImageFormat("png");
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
Config.setCodec("h264");
Config.setOverwriteOutput(true);
