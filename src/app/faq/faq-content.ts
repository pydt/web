// FAQ questions and answers. Answers are markdown. Ids are the #anchors people link to from the
// forum, so don't change an id once it has shipped.

export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSection {
  id: string;
  title: string;
  questions: FaqQuestion[];
}

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "getting-started",
    title: "Getting started",
    questions: [
      {
        id: "what-is-pydt",
        question: "What is Play Your Damn Turn?",
        answer: `A way to play hotseat games with people who aren't sitting next to you. When you finish your turn, the save is
uploaded here and the next player is notified that it's their turn. Everyone plays when it suits them, and nobody
has to be online at the same time.

It works with Civilization 7, Civilization 6, Civilization 5, Beyond Earth and Old World.`,
      },
      {
        id: "play-by-cloud",
        question: "How is this different from Civ 6's Play by Cloud?",
        answer: `Play by Cloud is Civ 6's own built-in version of the same idea. Play Your Damn Turn also works for the other
games above, and adds things like turn timers, substitute players, stats, a smack talk thread for every game,
turn notifications by email, browser or webhook (Discord), and a list of open games you can join.`,
      },
      {
        id: "client",
        question: "Do I need the desktop client?",
        answer: `It's strongly recommended. The client downloads your turn into the right folder, notices when you've saved
after finishing it, and uploads it for you. It runs on Windows, Mac and Linux.

Without it, you can download the save from the game's **Play Turn** tab, play it, and upload it there yourself.

Games are created, joined and managed on this website; the client only helps you play your turns.`,
      },
      {
        id: "token",
        question: "Where do I find the token for the client?",
        answer: `Sign in on this website with the Steam button, then open **Your Profile**. The token is shown there with a
button to copy it. Paste it into the client.

If you don't see **Your Profile**, you aren't signed in yet. The forum has its own login, so make sure you're on
www.playyourdamnturn.com and not the forum.`,
      },
      {
        id: "cross-platform",
        question: "Can Windows, Mac and Linux players play together?",
        answer: `Yes, as long as everyone has the same version of the game and the same DLC. If one platform gets a patch
before another, saves may not load until everyone is on the same version again.`,
      },
    ],
  },
  {
    id: "playing-turns",
    title: "Playing your turn",
    questions: [
      {
        id: "load-hotseat",
        question: "How do I load my turn in the game?",
        answer: `Turns are **hotseat** saves, so load them from the hotseat menu, not single player:

- **Civ 6, Civ 5 and Beyond Earth:** Multiplayer &rarr; Hot Seat &rarr; Load Game.
- **Civ 7 and Old World:** both need a PYDT mod. The game's **Info** tab on its page here explains how to set it up.

Play your turn, end it, and save when the game asks. The client uploads the save for you.`,
      },
      {
        id: "save-password",
        question: "Why does the save ask me for a password?",
        answer: `So you can't accidentally look at another player's turn. Play Your Damn Turn sets a random password for every
player except the one whose turn it is. You don't need to set or remember one.`,
      },
      {
        id: "upload-errors",
        question: "My turn won't upload. What should I check?",
        answer: `- Make sure you loaded **your** turn: the newest save the client downloaded, in the hotseat menu.
- Make sure you finished your turn and saved, and uploaded that save, not an older one.
- Errors about the wrong turn, round or player usually mean the save and Play Your Damn Turn disagree about whose
turn it is. Try **Revert Turn** (see below), or ask in [Game Support](https://discourse.playyourdamnturn.com/c/game-support/11) with a link to the game.`,
      },
      {
        id: "revert",
        question: "Something went wrong with a turn. Can we go back?",
        answer: `Yes. On the game's page, the **Revert Turn** tab rolls the game back to the previous turn. The player whose
turn it is and the game's creator can use it.`,
      },
      {
        id: "vacation",
        question: "I'm going away. What should I do?",
        answer: `Turn on **Vacation Mode** in **Your Profile**. In games with a turn timer your turns are skipped automatically
(the game's settings decide whether that's right away or when the timer runs out), and you won't get turn
notifications. Turn it off when you're back.`,
      },
      {
        id: "notifications",
        question: "How do I get notified when it's my turn?",
        answer: `The client notifies you when it's running. You can also get turn emails, browser notifications, and webhooks
(for example a post in a Discord channel), all set up in **Your Profile**.

Game creators can set a webhook for the whole game too. Add your Discord user ID on the profile's
**Webhook Notifications** tab to get pinged when a Discord webhook posts your turn. The **How do webhooks work?**
link next to each webhook box explains more.`,
      },
    ],
  },
  {
    id: "players",
    title: "Players leaving and joining",
    questions: [
      {
        id: "leave-game",
        question: "I want to leave a game. What are my options?",
        answer: `- **Before the game starts:** use **Leave Game** on the game's page.
- **Request Substitution:** keep playing until someone takes your place. Please do this if your position is still
viable.
- **Surrender:** you leave right away and an AI takes over your civ.`,
      },
      {
        id: "player-stopped",
        question: "A player stopped playing. What can we do?",
        answer: `- **Turn timer:** if the game has one, their turns are skipped automatically.
- **Kick:** the game's creator can kick a player who has had at least 24 hours to play their turn, under
**Admin Tools**. An AI takes over, or the creator can pick a substitute (see below).
- **Join after start:** if the game allows joining after it starts, a new player can join and take over that AI
civ from the game's page.

Please don't kick players without reason.`,
      },
      {
        id: "substitutes",
        question: "How do substitute players work?",
        answer: `Players with more than 500 turns played can sign up as substitutes in **Your Profile**, for the games they're
willing to step into. When the game's creator kicks someone, they can swap in one of those substitutes instead of
an AI.

To get a specific person (like a friend) into a game, turn on "Allow users to join after start" in the game's
settings and have them join the open civ. If that doesn't work for your game, ask in
[Game Support](https://discourse.playyourdamnturn.com/c/game-support/11).`,
      },
    ],
  },
  {
    id: "games",
    title: "Creating and changing games",
    questions: [
      {
        id: "game-passwords",
        question: "Why do so many games have passwords?",
        answer: `Most games are set up between friends or groups who already know each other. If you're looking for a game,
check the open games list for ones without a password, or start your own and leave the password blank.`,
      },
      {
        id: "change-started-game",
        question: "Can we change a game after it has started?",
        answer: `The game's creator can still change some things:

- **Edit Game:** description, password, turn timer, webhook, and whether players can join after the start.
- **Admin Tools &rarr; Restart Game:** go back to the first save within the first 10 rounds, for example to fix a
missed setting or a bad start.
- **Admin Tools &rarr; Manage Mods:** change the mods in the save.

The name can't be changed once the game has started. Turn order, game speed and the number of civs can't be changed
once the first turn has been played.

If you have another problem with a game, ask in
[Game Support](https://discourse.playyourdamnturn.com/c/game-support/11) with a link to the game.`,
      },
      {
        id: "reset-game-state",
        question: "What is Reset Game State on Next Upload?",
        answer: `It's for games whose saves have got ahead of where Play Your Damn Turn thinks the game is, mostly when a group
plays some turns online and then comes back here. The next upload is accepted as-is and resets the game's state.
For other turn problems, it's usually better to ask in [Game Support](https://discourse.playyourdamnturn.com/c/game-support/11) first.`,
      },
      {
        id: "delete-game",
        question: "How do I delete a game?",
        answer: `Before it starts, the game's creator can delete it from the game's page. Once it has started, end it as
described below.`,
      },
    ],
  },
  {
    id: "ending",
    title: "Ending a game",
    questions: [
      {
        id: "end-game",
        question: "How does a game end?",
        answer: `Play Your Damn Turn can't tell when someone has won in the game itself. When the game is decided, or your
group agrees it's over, everyone except one player **surrenders** from the game's page. As soon as fewer than two
human players are left, the game is marked as finished. It doesn't matter what order people surrender in. The last
player can press **End Game** on the game's page to take it off their list.`,
      },
      {
        id: "play-outside",
        question: "Can we take our game out of Play Your Damn Turn?",
        answer: `Yes. The game is a normal hotseat save, so download the latest turn from the game's page and keep playing it
however you like. If you want to come back later, the creator can use **Reset Game State on Next Upload** so the
next upload is accepted.`,
      },
    ],
  },
  {
    id: "help",
    title: "Getting help",
    questions: [
      {
        id: "get-help",
        question: "Where do I get help?",
        answer: `Post in [Game Support](https://discourse.playyourdamnturn.com/c/game-support/11) for problems with a specific game (include a link to it), or
[Bug Reports](https://discourse.playyourdamnturn.com/c/bug-reports/9) if something on the site or in the client isn't working. Ideas go in
[Feature Requests](https://discourse.playyourdamnturn.com/c/feature-requests/7).`,
      },
    ],
  },
];
