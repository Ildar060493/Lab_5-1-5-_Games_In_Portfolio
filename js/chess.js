class Game {
  constructor(containerId, turnId) {
    this.container = document.getElementById(containerId);
    this.turnIndicator = document.getElementById(turnId);
    this.board = [];
    this.turn = 'white';
    this.selected = null;
    this.initBoard();
    this.placePieces();
    this.render();
  }

  initBoard() {
    this.board = Array.from({length:8}, () => Array(8).fill(null));
  }

  placePieces() {
    const backRow = ['rook','knight','bishop','queen','king','bishop','knight','rook'];
    for (let c=0;c<8;c++){
      this.board[1][c] = { type:'pawn', color:'black' };
      this.board[6][c] = { type:'pawn', color:'white' };
      this.board[0][c] = { type:backRow[c], color:'black' };
      this.board[7][c] = { type:backRow[c], color:'white' };
    }
  }

  render() {
    this.container.innerHTML = '';
    for (let r=0;r<8;r++){
      for (let c=0;c<8;c++){
        const cell = document.createElement('div');
        cell.className = `chess-cell ${(r+c)%2===0 ? 'light':'dark'}`;
        cell.dataset.row = r;
        cell.dataset.col = c;
        const piece = this.board[r][c];
        if(piece) cell.textContent = this.getPieceSymbol(piece);
        cell.addEventListener('click', ()=>this.onCellClick(r,c));
        this.container.appendChild(cell);
      }
    }
    this.updateTurn();
  }

  getPieceSymbol(piece) {
    const symbols = {
      white:{ king:'♔', queen:'♕', rook:'♖', bishop:'♗', knight:'♘', pawn:'♙' },
      black:{ king:'♚', queen:'♛', rook:'♜', bishop:'♝', knight:'♞', pawn:'♟' }
    };
    return symbols[piece.color][piece.type];
  }

  onCellClick(r,c) {
    const piece = this.board[r][c];
    if(this.selected){
      this.movePiece(this.selected.row,this.selected.col,r,c);
      this.selected=null;
      this.render();
    } else if(piece && piece.color===this.turn){
      this.selected={row:r,col:c};
      this.render();
      this.highlightMoves(r,c);
    }
  }

  highlightMoves(r,c){
    const cellElems = this.container.querySelectorAll('.chess-cell');
    cellElems.forEach(cell=>{
      const row = parseInt(cell.dataset.row);
      const col = parseInt(cell.dataset.col);
      if(!this.board[row][col]) cell.classList.add('possible-move');
    });
  }

  movePiece(fromR,fromC,toR,toC){
    this.board[toR][toC] = this.board[fromR][fromC];
    this.board[fromR][fromC] = null;
    this.switchTurn();
  }

  switchTurn(){
    this.turn = this.turn==='white' ? 'black' : 'white';
  }

  updateTurn(){
    this.turnIndicator.textContent = `Ход: ${this.turn==='white' ? 'белые':'черные'}`;
  }
}

const chessGame = new Game('chessContainer','turnIndicator');

document.getElementById('newGameBtn').addEventListener('click', ()=>{
  new Game('chessContainer','turnIndicator');
});
