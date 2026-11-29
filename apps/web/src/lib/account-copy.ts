const english = {
  account: "Account", workspaces: "Workspaces", navigation: "Account navigation",
  signOut: "Sign out", preferencesIntro: "Preferences for your development test account.",
  languageTime: "Language and time", savePreferences: "Save preferences", appLanguage: "App language",
  outputLanguage: "Default output language", timezone: "Timezone", timezoneExample: "Example: Asia/Karachi",
  details: "Account details", accountId: "Account ID", created: "Created", usage: "Storage and sync usage",
  unavailableUsage: "Unavailable in this phase.", activeWorkspace: "Active workspace",
  workspaceCreated: "Workspace created.", privateList: "Your private workspaces", noWorkspaces: "No workspaces to show on this page.",
  activate: "Set active", rename: "Rename workspace", saveName: "Save name", workspaceName: "Workspace name",
  firstPage: "First page", nextPage: "Next page", createPrivate: "Create a private workspace", createWorkspace: "Create workspace",
  saving: "Saving…", changesSaved: "Changes saved.", workspaceChanged: "Active workspace changed.",
  unverified: "This request could not be verified.", invalidName: "Enter a workspace name of 1 to 100 characters.",
  unavailableWorkspace: "This workspace is unavailable.", invalidPreferences: "Select supported languages and enter a valid IANA timezone.",
  checkName: "Check the workspace name.", saveFailed: "Could not save. Try again.", unavailable: "Unavailable",
};

const urdu: typeof english = {
  account: "اکاؤنٹ", workspaces: "ورک اسپیسز", navigation: "اکاؤنٹ کے صفحات",
  signOut: "سائن آؤٹ کریں", preferencesIntro: "آپ کے ترقیاتی آزمائشی اکاؤنٹ کی ترجیحات۔",
  languageTime: "زبان اور وقت", savePreferences: "ترجیحات محفوظ کریں", appLanguage: "ایپ کی زبان",
  outputLanguage: "نتائج کی طے شدہ زبان", timezone: "ٹائم زون", timezoneExample: "مثال: Asia/Karachi",
  details: "اکاؤنٹ کی تفصیلات", accountId: "اکاؤنٹ آئی ڈی", created: "تاریخ تخلیق", usage: "اسٹوریج اور سنک کا استعمال",
  unavailableUsage: "اس مرحلے میں دستیاب نہیں ہے۔", activeWorkspace: "فعال ورک اسپیس",
  workspaceCreated: "ورک اسپیس بن گئی۔", privateList: "آپ کی نجی ورک اسپیسز", noWorkspaces: "اس صفحے پر ورک اسپیس نہیں ہے۔",
  activate: "فعال بنائیں", rename: "ورک اسپیس کا نام بدلیں", saveName: "نام محفوظ کریں", workspaceName: "ورک اسپیس کا نام",
  firstPage: "پہلا صفحہ", nextPage: "اگلا صفحہ", createPrivate: "نجی ورک اسپیس بنائیں", createWorkspace: "ورک اسپیس بنائیں",
  saving: "محفوظ ہو رہا ہے…", changesSaved: "تبدیلیاں محفوظ ہو گئیں۔", workspaceChanged: "فعال ورک اسپیس بدل گئی۔",
  unverified: "درخواست کی تصدیق نہیں ہو سکی۔", invalidName: "ورک اسپیس کا نام ۱ سے ۱۰۰ حروف تک درج کریں۔",
  unavailableWorkspace: "یہ ورک اسپیس دستیاب نہیں ہے۔", invalidPreferences: "دستیاب زبانیں منتخب کریں اور درست IANA ٹائم زون درج کریں۔",
  checkName: "ورک اسپیس کا نام چیک کریں۔", saveFailed: "تبدیلی محفوظ نہیں ہوئی۔ دوبارہ کوشش کریں۔", unavailable: "دستیاب نہیں",
};

export type AccountLocale = "en" | "ur";
export type AccountCopyKey = keyof typeof english;
export const accountCopy = (locale: AccountLocale = "en") => locale === "ur" ? urdu : english;
