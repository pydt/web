import { Component, ChangeDetectionStrategy, ElementRef, inject, viewChild } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NavigationSkipped, Router } from "@angular/router";
import { filter } from "rxjs";

const FORUM_URL = "https://discourse.playyourdamnturn.com";

@Component({
  selector: "pydt-forum",
  templateUrl: "./forum.component.html",
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ForumComponent {
  private readonly frame = viewChild.required<ElementRef<HTMLIFrameElement>>("forumFrame");

  constructor() {
    // Browsing inside the frame doesn't change our URL, so clicking the Forum link while already on /forum is a
    // skipped navigation. Send the frame back to the forum's front page instead of doing nothing (forum #3709).
    inject(Router)
      .events.pipe(
        filter(e => e instanceof NavigationSkipped),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.frame().nativeElement.src = FORUM_URL;
      });
  }
}
