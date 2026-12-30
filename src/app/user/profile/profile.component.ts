import { HttpClient } from "@angular/common/http";
import { Component, OnInit, ChangeDetectionStrategy, inject } from "@angular/core";
import {
  AuthService as AuthApi,
  CivGame,
  CurrentUserDataWithPud,
  MetadataCacheService,
  PrivateUserData,
  ProfileCacheService,
  User,
  UserService,
} from "pydt-shared";
import { BehaviorSubject, combineLatest } from "rxjs";
import { map } from "rxjs/operators";
import { AuthService, NotificationService } from "../../shared";
import { Router, RouterLink } from "@angular/router";
import { UserInfoComponent } from "../info/info.component";
import { WebhookHelpComponent } from "../../shared/webhook-help/webhook-help.component";
import { FormsModule } from "@angular/forms";
import { TabsetComponent, TabDirective } from "ngx-bootstrap/tabs";
import { ClipboardModule } from "ngx-clipboard";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "pydt-user-profile",
  templateUrl: "./profile.component.html",
  styleUrls: ["./profile.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    UserInfoComponent,
    FormsModule,
    TabsetComponent,
    TabDirective,
    ClipboardModule,
    RouterLink,
    AsyncPipe,
    WebhookHelpComponent,
  ],
})
export class UserProfileComponent implements OnInit {
  private authApi = inject(AuthApi);
  private userApi = inject(UserService);
  private auth = inject(AuthService);
  private http = inject(HttpClient);
  notificationService = inject(NotificationService);
  private profileCache = inject(ProfileCacheService);
  private metadataCache = inject(MetadataCacheService);
  private router = inject(Router);

  token: string;
  substitutionModel: { [index: string]: boolean } = {};
  loaded: boolean;
  noDiscourseUser: boolean;
  games: CivGame[];

  currentUser$ = new BehaviorSubject<CurrentUserDataWithPud>(null);
  pushSupported$ = this.notificationService.pushState$.pipe(map(x => x.supported));
  notificationsEnabled$ = combineLatest([this.currentUser$, this.notificationService.pushState$]).pipe(
    map(l => {
      const wps = l[0]?.pud?.webPushSubscriptions || [];
      const endpoint = l[1].endpoint;

      return !!endpoint && !!wps.find(x => x.endpoint === endpoint);
    }),
  );

  async ngOnInit(): Promise<void> {
    this.token = this.auth.getToken();

    this.currentUser$.next(await this.userApi.getCurrentWithPud().toPromise());
    this.games = (await this.metadataCache.getCivGameMetadata()).civGames;

    for (const game of this.games) {
      this.substitutionModel[game.id] = (this.user.willSubstituteForGameTypes || []).indexOf(game.id) >= 0;
    }

    this.loaded = true;

    await this.testForumUsername();
  }

  get user(): User {
    return this.currentUser$.value?.user;
  }

  get pud(): PrivateUserData {
    return this.currentUser$.value?.pud;
  }

  private setUser(user: User): void {
    this.currentUser$.next({
      ...this.currentUser$.value,
      user,
    });
  }

  private setPud(pud: PrivateUserData): void {
    this.currentUser$.next({
      ...this.currentUser$.value,
      pud,
    });
  }

  async testForumUsername(): Promise<void> {
    const effectiveUserName = this.user.forumUsername || this.user.displayName;
    const discourseUrl = `https://discourse.playyourdamnturn.com/users/${effectiveUserName}.json`;

    try {
      await this.http.get(discourseUrl).toPromise();
      this.noDiscourseUser = false;
    } catch {
      this.noDiscourseUser = true;
    }
  }

  logout() {
    this.auth.logout();
    void this.router.navigate(["/"]);
  }

  async subscribeWebPush(): Promise<void> {
    const pud = await this.notificationService.subscribeToPushNotifications();

    if (pud) {
      this.setPud(pud);
    }
  }

  async unsubscribeWebPush(): Promise<void> {
    const pud = await this.notificationService.unsubscribeToPushNotifications();

    if (pud) {
      this.setPud(pud);
    }
  }

  hasNewGameEmailType(type: string) {
    return this.pud.newGameEmailTypes.some(x => x === type);
  }

  toggleNewGameEmailType(type: string) {
    if (this.hasNewGameEmailType(type)) {
      this.pud.newGameEmailTypes = this.currentUser$.value.pud.newGameEmailTypes.filter(x => x !== type);
    } else {
      this.pud.newGameEmailTypes = [...new Set([...this.pud.newGameEmailTypes, type])];
    }
  }

  onEmailSubmit(): void {
    this.userApi
      .setNotificationEmail({
        emailAddress: this.pud.emailAddress,
        newTurnEmails: !!this.pud.newTurnEmails,
        newGameEmails: !!this.pud.newGameEmails,
        newGameEmailFilter: this.pud.newGameEmailFilter || "",
        newGameEmailsWithPasswords: !!this.pud.newGameEmailsWithPasswords,
        newGameEmailTypes: this.pud.newGameEmailTypes,
      })
      .subscribe(pud => {
        this.setPud(pud);
        this.notificationService.showAlert({
          type: "success",
          msg: "Email notification settings updated!",
        });
      });
  }

  onWebhookSubmit(): void {
    const { webhookUrl, discordUserId } = this.currentUser$.value.pud;

    // The API requires webhookUrl, and it's undefined until one is saved. Blank clears it.
    this.userApi.setWebhookUrl({ webhookUrl: webhookUrl || "", discordUserId: discordUserId || "" }).subscribe(pud => {
      this.setPud(pud);
      this.notificationService.showAlert({
        type: "success",
        msg: "Webhook updated!",
      });
    });
  }

  async onForumUsernameSubmit(): Promise<void> {
    const user = await this.userApi
      .setForumUsername({ forumUsername: this.currentUser$.value.user.forumUsername })
      .toPromise();

    this.setUser(user);
    this.notificationService.showAlert({
      type: "success",
      msg: "Forum Username updated!",
    });

    await this.testForumUsername();
  }

  onSubstitutionSubmit(): void {
    const willSubstituteForGameTypes: string[] = [];

    for (const game of this.games) {
      if (this.substitutionModel[game.id]) {
        willSubstituteForGameTypes.push(game.id);
      }
    }

    this.userApi.setSubstitutionPrefs({ willSubstituteForGameTypes }).subscribe(() => {
      this.notificationService.showAlert({
        type: "success",
        msg: "Substitution Preferences updated!",
      });
    });
  }

  onUserInfoSubmit(): void {
    this.userApi
      .setUserInformation({
        comments: this.user.comments,
        timezone: this.user.timezone,
        vacationMode: this.user.vacationMode,
      })
      .subscribe(() => {
        this.profileCache.clearProfile(this.user.steamId);
        this.notificationService.showAlert({
          type: "success",
          msg: "User Information updated!",
        });
      });
  }

  async updateTokenNonce() {
    const newToken = await this.authApi.updateTokenNonce().toPromise();
    this.token = newToken;
    this.auth.store(newToken, this.auth.getSteamProfile());
  }
}
