import * as hmUI from "@zos/ui";
import { createModal } from "@zos/interaction";
import { push } from "@zos/router";

Page({
  onInit() {
    this.board = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];
    this.X_VAL = 1; //X
    this.O_VAL = 2; //O
    this.currentMove = this.X_VAL;
    this.moveCount = 0 // tracks if draw
    this.ADDITIONAL_VALUE = 92;
    this.X_START = 67;
    this.Y_START = 87;
  },
  showDialog(txt) {
    const dialog = createModal({
    content: txt,
    autoHide: false,
    onClick: (keyObj) => {
        push({url: "page/index"})
    },
    });

    dialog.show(true);
  },
  checkWin() {
    let youWin = false;
    for (let row = 0; row < 3; row++) {
        let totalX = 0;
        let totalY = 0;
        for (let col = 0; col < 3; col++) {
            if (this.board[row][col] == this.currentMove) {
                totalX += 1;
            }
        }
        if (totalX == 3) {
            youWin = true;
            break;
        }

        for (let col = 0; col < 3; col++) {
            if (this.board[col][row] == this.currentMove) {
                totalY += 1;
            }
        }

        if (totalY == 3) {
            youWin = true;
            break;
        }

    }

    // check diagonals
    if (
        (
            this.board[0][0] == this.currentMove 
            && this.board[1][1] == this.currentMove 
            && this.board[2][2] == this.currentMove
        )
        ||
        (
            this.board[2][0] == this.currentMove 
            && this.board[1][1] == this.currentMove 
            && this.board[0][2] == this.currentMove
        )
    ) {
        youWin = true;
    }
    

    if (youWin) {
        console.log(`${this.currentMove} wins!`);
        let p = (this.currentMove == 1)? 'X': 'O';
        this.showDialog(`${p} wins!!!`);
    }

    if (this.moveCount == 9 && !youWin) {
        this.showDialog("It's a draw!!!");
    }
    this.currentMove = (this.currentMove == this.X_VAL)? this.O_VAL: this.X_VAL;
  },
  buttonClicked(thisY, thisX, thisButton) {
    //console.log(thisX)
    //console.log(thisY)

    if (this.board[thisX][thisY] == 0) {
        thisButton.setProperty(hmUI.prop.SRC, (this.currentMove == this.X_VAL)? "x.png": "o.png");
        this.board[thisX][thisY] = this.currentMove;
        this.moveCount += 1;
        this.checkWin();
    }
  },
  build() {
    hmUI.setStatusBarVisible(false);
    // draw background
    const img = hmUI.createWidget(hmUI.widget.IMG, {
      x: 0,
      y: 0,
      src: "bg_game.png"
    });
    // draw buttons
    let currentX = this.X_START;
    for (let row = 0; row < 3; row++) {
        let currentY = this.Y_START;
        for (let col = 0; col < 3; col++) {

            const imgButton = hmUI.createWidget(hmUI.widget.IMG, {
                x: currentX,
                y: currentY,    
                src: "blank.png"
            });
            imgButton.addEventListener(hmUI.event.CLICK_UP, (info) => {
                this.buttonClicked(row, col, imgButton)
            });
            currentY += this.ADDITIONAL_VALUE;
        }
        currentX += this.ADDITIONAL_VALUE;
    }
  },
  onDestroy() {
    console.log("page onDestroy invoked");
  },
})
