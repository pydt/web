import { Game, DLC, CivGame, CivMap, CountdownUtility } from "pydt-shared";

export class ConfigureGameModel {
  private _slots = this.civGame.mapSizes[2]?.players || 6;
  private _mapFile = this.civGame.maps[0]?.file;
  private _mapSize = this.civGame.mapSizes[2]?.key;

  public displayName: string;
  public description: string;
  public humans = this.civGame.mapSizes[2]?.players || 6;
  public dlc: { [index: string]: boolean } = {};
  public password: string;
  public webhookUrl: string;
  public gameSpeed = this.civGame.gameSpeeds[0]?.key;
  public allowJoinAfterStart = false;
  public randomOnly: Game.RandomOnlyEnum = Game.RandomOnlyEnum.Either;
  public allowDuplicateLeaders = false;
  public turnTimerEnabled;
  public turnTimerVacationHandling: Game.TurnTimerVacationHandlingEnum =
    Game.TurnTimerVacationHandlingEnum.SkipAfterTimer;
  // Off: the turn timer waits on a player who asked for a substitute. Forum #14493.
  public turnTimerSkipSubstitutionRequested = false;
  // Max average turn time (over each player's last 100 turns) to join, in hours. Forum #9293.
  public maxTurnAverageEnabled = false;
  public maxTurnAverageHours = 10;

  constructor(
    public civGame: CivGame,
    public turnTimerMinutes?: number,
  ) {
    this.turnTimerEnabled = !!turnTimerMinutes;
    this.turnTimerMinutes = this.turnTimerMinutes || 1440;
  }

  initialize(game: Game) {
    this.displayName = game.displayName;
    this.description = game.description;
    this._slots = game.slots;
    this.humans = game.humans;
    this.password = game.hashedPassword;
    this.gameSpeed = game.gameSpeed;
    this._mapFile = game.mapFile;
    this._mapSize = game.mapSize;
    this.allowJoinAfterStart = game.allowJoinAfterStart;
    this.randomOnly = game.randomOnly || "EITHER";
    this.allowDuplicateLeaders = game.allowDuplicateLeaders;
    this.webhookUrl = game.webhookUrl;
    this.turnTimerVacationHandling = game.turnTimerVacationHandling || "SKIP_AFTER_TIMER";
    this.turnTimerSkipSubstitutionRequested = !!game.turnTimerSkipSubstitutionRequested;
    this.maxTurnAverageEnabled = !!game.maxRecentTurnAverageMinutes;
    this.maxTurnAverageHours = game.maxRecentTurnAverageMinutes ? game.maxRecentTurnAverageMinutes / 60 : 10;

    for (const dlcId of game.dlc || []) {
      this.dlc[dlcId] = true;
    }
  }

  get emptyGame(): Game {
    return {
      gameType: this.civGame.id,
    } as Game;
  }

  get slots(): number {
    return this._slots;
  }

  // Adding slots adds human slots (the AI count stays the same). Removing slots takes AI slots
  // first and only then human ones, so 3 humans + 1 AI going to 3 slots leaves 3 humans (forum #10421).
  // The slider's minimum keeps slots at or above the players already in the game.
  set slots(slots: number) {
    const newSlots = Number(slots);

    if (newSlots > this._slots) {
      this.humans += newSlots - this._slots;
    } else {
      this.humans = Math.min(this.humans, newSlots);
    }

    this._slots = newSlots;
  }

  dlcSelected(dlc: DLC): boolean {
    return Object.keys(this.dlc).some(key => key === dlc.id && this.dlc[key]);
  }

  get dlcIdArray(): string[] {
    return Object.keys(this.dlc).filter(key => this.dlc[key]);
  }

  get selectedMap(): CivMap {
    return this.civGame.maps.find(map => map.file === this.mapFile);
  }

  get mapFile() {
    return this._mapFile;
  }

  set mapFile(value: string) {
    if (this._mapFile !== value) {
      this._mapFile = value;

      if (this.selectedMap && this.selectedMap.mapSize) {
        this.mapSize = this.selectedMap.mapSize.key;
      }
    }
  }

  get mapSize() {
    return this._mapSize;
  }

  set mapSize(value: string) {
    if (this._mapSize !== value) {
      this._mapSize = value;

      const ms = this.civGame.mapSizes.find(x => x.key === value);

      if (ms) {
        this.slots = ms.players;
        this.humans = ms.players;
      }
    }
  }

  get turnTimerMinutesString(): string {
    if (!this.turnTimerEnabled) {
      return "";
    }

    return CountdownUtility.countdown(0, this.turnTimerMinutes * 60 * 1000, 3);
  }

  toJSON(): unknown {
    return {
      displayName: this.displayName,
      description: this.description,
      slots: this.slots,
      humans: this.humans,
      password: this.password,
      dlc: this.dlcIdArray,
      gameSpeed: this.gameSpeed,
      gameType: this.civGame.id,
      mapFile: this.mapFile,
      mapSize: this.mapSize,
      allowJoinAfterStart: this.allowJoinAfterStart,
      randomOnly: this.randomOnly,
      allowDuplicateLeaders: this.allowDuplicateLeaders,
      ...(this.turnTimerEnabled
        ? {
            turnTimerMinutes: this.turnTimerMinutes,
            turnTimerVacationHandling: this.turnTimerVacationHandling,
            turnTimerSkipSubstitutionRequested: this.turnTimerSkipSubstitutionRequested,
          }
        : {}),
      ...(this.maxTurnAverageEnabled ? { maxRecentTurnAverageMinutes: this.maxTurnAverageHours * 60 } : {}),
      webhookUrl: this.webhookUrl,
    };
  }
}
