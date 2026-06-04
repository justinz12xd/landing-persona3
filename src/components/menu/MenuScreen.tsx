"use client";

import { assets } from "@/lib/assets";
import { MenuVideo } from "@/components/menu/MenuVideo";
import { P3MenuOverlay } from "@/components/menu/P3MenuOverlay";

export function MenuScreen() {
  return (
    <div id="menu-screen">
      <MenuVideo src={assets.videos.mainMenu} loop />
      <P3MenuOverlay />
    </div>
  );
}
