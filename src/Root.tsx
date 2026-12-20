import React from "react";
import { Composition } from "remotion";
import { StoryAd } from "./StoryAd";
export const Root: React.FC = () => <Composition id="WorldTGShopStory" component={StoryAd} durationInFrames={900} fps={30} width={1080} height={1920} />;
