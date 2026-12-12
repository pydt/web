import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MarkdownComponent } from "ngx-markdown";
import { FAQ_SECTIONS } from "./faq-content";

// Frequently asked questions, built from the most common Game Support and Bug Reports topics on the
// forum. Each question has its own #anchor so forum replies can link straight to an answer.
@Component({
  selector: "pydt-faq",
  templateUrl: "./faq.component.html",
  styleUrls: ["./faq.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MarkdownComponent, RouterLink],
})
export class FaqComponent {
  // The site's markdown setup turns every line break into <br>, but the answers are wrapped for
  // readability in the source. Join lines within a paragraph or list item; keep blank lines and the
  // start of each list item.
  readonly sections = FAQ_SECTIONS.map(section => ({
    ...section,
    questions: section.questions.map(q => ({
      ...q,
      answer: q.answer.replace(/([^\n])\n(?!\n|- )/g, "$1 "),
    })),
  }));
}
