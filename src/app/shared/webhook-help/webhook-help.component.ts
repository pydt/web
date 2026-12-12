import { ChangeDetectionStrategy, Component, input, viewChild } from "@angular/core";
import { ModalDirective } from "ngx-bootstrap/modal";

// "How do webhooks work?" link plus the pop-up it opens: when PYDT calls a webhook, what it sends,
// and how to point one at a Discord channel. Used next to the game and the profile webhook boxes.
@Component({
  selector: "pydt-webhook-help",
  templateUrl: "./webhook-help.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalDirective],
  // The pop-up sits inside the form's help text (small, grey) on the game page and in a plain
  // paragraph on the profile, and would inherit that text style. Reset it so both look the same.
  styles: `
    .modal {
      font-size: var(--bs-body-font-size);
      font-weight: var(--bs-body-font-weight);
      line-height: var(--bs-body-line-height);
      color: var(--bs-body-color);
    }
  `,
})
export class WebhookHelpComponent {
  // "game": the game's webhook (every player's turns); "user": the profile webhook (your turns only)
  readonly kind = input<"game" | "user">("game");
  readonly modal = viewChild.required<ModalDirective>("modal");

  readonly examplePayload = JSON.stringify(
    {
      gameName: "Friday Night Civ",
      userName: "Bob",
      round: 42,
      civName: "Rome",
      leaderName: "Trajan",
      content: "It's Bob's turn in Friday Night Civ (Round 42)",
      steamId: "--player's steam id--",
      discordUserId: "--player's discord user id--",
      value1: "Friday Night Civ",
      value2: "Bob",
      value3: 42,
    },
    null,
    2,
  );

  show(): void {
    this.modal().show();
  }

  hide(): void {
    this.modal().hide();
  }
}
