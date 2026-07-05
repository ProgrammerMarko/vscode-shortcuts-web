const fakeUsers = [
  {
    username: "linuxUser",
    email: "linux@vub.hr",
    preferredOS: "Linux",
    password: "linux",
  },
  {
    username: "windowsUser",
    email: "windows@vub.hr",
    preferredOS: "Windows",
    password: "windows",
  },
  {
    username: "macUser",
    email: "mac@vub.hr",
    preferredOS: "Mac",
    password: "mac",
  },
];

const shortcutsWindows = [
  {
    keys: "Ctrl+P",
    group: "Navigation",
    description: "Quick Open, Go to File",
  },
  {
    keys: "Ctrl+Shift+P",
    group: "Navigation",
    description: "Show Command Palette",
  },
  { keys: "Ctrl+`", group: "View", description: "Toggle Integrated Terminal" },
  { keys: "Ctrl+B", group: "View", description: "Toggle Sidebar Visibility" },
  {
    keys: "Ctrl+Shift+E",
    group: "View",
    description: "Show Explorer / Focus on Explorer",
  },
  { keys: "Ctrl+Shift+F", group: "Search", description: "Search Across Files" },
  { keys: "Ctrl+Shift+M", group: "View", description: "Show Problems Panel" },
  { keys: "Ctrl+Shift+O", group: "Navigation", description: "Go to Symbol..." },
  { keys: "Ctrl+G", group: "Navigation", description: "Go to Line..." },
  { keys: "Ctrl+Shift+\\", group: "Navigation", description: "Go to Bracket" },
  { keys: "Ctrl+/", group: "Editing", description: "Toggle Line Comment" },
  { keys: "Alt+Up/Down", group: "Editing", description: "Move Line Up/Down" },
  {
    keys: "Shift+Alt+Up/Down",
    group: "Editing",
    description: "Copy Line Up/Down",
  },
  { keys: "Ctrl+Space", group: "Editing", description: "Trigger Suggest" },
  { keys: "Ctrl+Shift+K", group: "Editing", description: "Delete Line" },
];

const shortcutsLinux = [
  {
    keys: "Ctrl+P",
    group: "Navigation",
    description: "Quick Open, Go to File",
  },
  {
    keys: "Ctrl+Shift+P",
    group: "Navigation",
    description: "Show Command Palette",
  },
  { keys: "Ctrl+`", group: "View", description: "Toggle Integrated Terminal" },
  { keys: "Ctrl+B", group: "View", description: "Toggle Sidebar Visibility" },
  {
    keys: "Ctrl+Shift+E",
    group: "View",
    description: "Show Explorer / Focus on Explorer",
  },
  { keys: "Ctrl+Shift+F", group: "Search", description: "Search Across Files" },
  { keys: "Ctrl+Shift+M", group: "View", description: "Show Problems Panel" },
  { keys: "Ctrl+Shift+O", group: "Navigation", description: "Go to Symbol..." },
  { keys: "Ctrl+G", group: "Navigation", description: "Go to Line..." },
  { keys: "Ctrl+Shift+\\", group: "Navigation", description: "Go to Bracket" },
  { keys: "Ctrl+/", group: "Editing", description: "Toggle Line Comment" },
  { keys: "Alt+Up/Down", group: "Editing", description: "Move Line Up/Down" },
  {
    keys: "Shift+Alt+Up/Down",
    group: "Editing",
    description: "Copy Line Up/Down",
  },
  { keys: "Ctrl+Space", group: "Editing", description: "Trigger Suggest" },
  { keys: "Ctrl+Shift+K", group: "Editing", description: "Delete Line" },
];

const shortcutsMac = [
  { keys: "Cmd+P", group: "Navigation", description: "Quick Open, Go to File" },
  {
    keys: "Cmd+Shift+P",
    group: "Navigation",
    description: "Show Command Palette",
  },
  { keys: "Ctrl+`", group: "View", description: "Toggle Integrated Terminal" },
  { keys: "Cmd+B", group: "View", description: "Toggle Sidebar Visibility" },
  {
    keys: "Cmd+Shift+E",
    group: "View",
    description: "Show Explorer / Focus on Explorer",
  },
  { keys: "Cmd+Shift+F", group: "Search", description: "Search Across Files" },
  { keys: "Cmd+Shift+M", group: "View", description: "Show Problems Panel" },
  { keys: "Cmd+Shift+O", group: "Navigation", description: "Go to Symbol..." },
  { keys: "Cmd+G", group: "Navigation", description: "Go to Line..." },
  { keys: "Cmd+Shift+\\", group: "Navigation", description: "Go to Bracket" },
  { keys: "Cmd+/", group: "Editing", description: "Toggle Line Comment" },
  {
    keys: "Option+Up/Down",
    group: "Editing",
    description: "Move Line Up/Down",
  },
  {
    keys: "Shift+Option+Up/Down",
    group: "Editing",
    description: "Copy Line Up/Down",
  },
  { keys: "Cmd+Space", group: "Editing", description: "Trigger Suggest" },
  { keys: "Cmd+Shift+K", group: "Editing", description: "Delete Line" },
];

const allShortcutKeysWindows = shortcutsWindows.map((s) => s.keys);
const allShortcutKeysMac = shortcutsMac.map((s) => s.keys);
const allShortcutKeysLinux = shortcutsLinux.map((s) => s.keys);
