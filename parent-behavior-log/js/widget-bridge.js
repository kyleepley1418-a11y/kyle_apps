/**
 * Native Widget & Deep-Link Bridge (Steps 8 & 9)
 * Safe no-op in plain browser PWAs; when running inside Capacitor Android/iOS,
 * writes today's count + last log time to native shared storage (Capacitor Preferences
 * with iOS App Group + Android SharedPreferences via WidgetBridge plugin),
 * refreshes home-screen widgets, and listens for `behaviorlog://log/quick`.
 */

const APP_GROUP_NAME = 'group.com.parentbehaviorlog.app';

/**
 * Formats a Date as local YYYY-MM-DD so widgets can detect midnight resets.
 */
function toLocalDateKey(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Formats a timestamp in ms as short local time (e.g. "3:42 PM").
 */
function toShortTime(ms) {
  return new Date(ms).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Writes today's log count and last log time to Capacitor Preferences + native widget storage
 * and triggers a native widget refresh.
 * @param {{count: number, lastTimestamp: number|null}} summary
 */
export async function syncWidgetSharedData(summary) {
  const count = Number(summary?.count || 0);
  const lastMs = summary?.lastTimestamp || null;
  const lastTime = lastMs ? toShortTime(lastMs) : '';
  const dateKey = toLocalDateKey(Date.now());

  const cap = window.Capacitor;
  const prefs = cap?.Plugins?.Preferences;
  const widgetPlugin = cap?.Plugins?.WidgetBridge;

  if (prefs) {
    try {
      // On iOS, configure Preferences to use the shared App Group suite
      if (typeof prefs.configure === 'function') {
        await prefs.configure({ group: APP_GROUP_NAME });
      }
      await Promise.all([
        prefs.set({ key: 'widget_today_count', value: String(count) }),
        prefs.set({ key: 'widget_last_time', value: lastTime }),
        prefs.set({ key: 'widget_today_date', value: dateKey }),
      ]);
    } catch (err) {
      console.warn('Capacitor Preferences sync warning:', err);
    }
  }

  if (widgetPlugin && typeof widgetPlugin.updateWidget === 'function') {
    try {
      await widgetPlugin.updateWidget({
        count,
        lastTime,
        dateKey,
      });
    } catch (err) {
      console.warn('Native WidgetBridge update warning:', err);
    }
  }
}

/**
 * Registers deep-link listeners for `behaviorlog://log/quick` across cold start and warm resume.
 * @param {(url: string) => void} onQuickLogDeepLink
 */
export function registerDeepLinkListener(onQuickLogDeepLink) {
  const cap = window.Capacitor;
  const appPlugin = cap?.Plugins?.App;
  if (!appPlugin) return;

  if (typeof appPlugin.addListener === 'function') {
    appPlugin.addListener('appUrlOpen', (event) => {
      const url = event?.url || '';
      if (url.startsWith('behaviorlog://log/quick')) {
        onQuickLogDeepLink(url);
      }
    });
  }

  if (typeof appPlugin.getLaunchUrl === 'function') {
    appPlugin
      .getLaunchUrl()
      .then((res) => {
        const url = res?.url || '';
        if (url.startsWith('behaviorlog://log/quick')) {
          onQuickLogDeepLink(url);
        }
      })
      .catch(() => {});
  }
}
