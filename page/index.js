import * as Styles from "zosLoader:./index.[pf].layout.js";
import * as hmUI from "@zos/ui";
import { push } from "@zos/router";

Page({
  build() {
    hmUI.setStatusBarVisible(false)
    const img = hmUI.createWidget(hmUI.widget.IMG, {
      x: 0,
      y: 0,
      src: "bg.png"
    });

    const btnPlay = hmUI.createWidget(hmUI.widget.BUTTON, Styles.PLAY_BUTTON_STYLE);

    btnPlay.addEventListener(hmUI.event.CLICK_UP, (info) => {
      push({url: "page/game"});
    })

  }
})
