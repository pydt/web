import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  OnInit,
  signal,
} from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { MarkdownComponent } from "ngx-markdown";
import { CivGame, MetadataCacheService } from "pydt-shared";
import { BrowserDataService } from "../shared/browser-data.service";
import { FAQ_SECTIONS } from "./faq-content";
import { gameInfoSection } from "./game-info-section";

// The site's markdown setup turns every line break into <br>, but the answers are wrapped for
// readability in the source. Join lines within a paragraph or list item; keep blank lines and the
// start of each list item.
const STATIC_SECTIONS = FAQ_SECTIONS.map(section => ({
  ...section,
  questions: section.questions.map(q => ({
    ...q,
    answer: q.answer.replace(/([^\n])\n(?!\n|- )/g, "$1 "),
  })),
}));

// Frequently asked questions, built from the most common Game Support and Bug Reports topics on the
// forum. Each question has its own #anchor so forum replies can link straight to an answer.
@Component({
  selector: "pydt-faq",
  templateUrl: "./faq.component.html",
  styleUrls: ["./faq.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MarkdownComponent, RouterLink],
})
export class FaqComponent implements OnInit {
  private readonly metadataCache = inject(MetadataCacheService);
  private readonly browserData = inject(BrowserDataService);
  private readonly route = inject(ActivatedRoute);
  private readonly injector = inject(Injector);

  private readonly games = signal<CivGame[]>([]);

  // Game info goes just before the last section (Getting help)
  readonly sections = computed(() => {
    const gameInfo = gameInfoSection(this.games());

    return gameInfo ? [...STATIC_SECTIONS.slice(0, -1), gameInfo, ...STATIC_SECTIONS.slice(-1)] : STATIC_SECTIONS;
  });

  async ngOnInit(): Promise<void> {
    // This page is prerendered at build time, which shouldn't depend on the API
    if (!this.browserData.isBrowser()) {
      return;
    }

    try {
      this.games.set((await this.metadataCache.getCivGameMetadata()).civGames);
    } catch {
      // The rest of the FAQ doesn't need the API, so just leave the game info out
      return;
    }

    // The router already scrolled to the linked question, but the game info moves things around
    // (and may be what was linked to)
    const fragment = this.route.snapshot.fragment;

    if (fragment) {
      afterNextRender(() => document.getElementById(fragment)?.scrollIntoView(), { injector: this.injector });
    }
  }
}
