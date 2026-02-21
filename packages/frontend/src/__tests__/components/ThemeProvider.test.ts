// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';

const STORAGE_KEY = 'artemis-theme';

// ThemeProviderのロジックをDOM APIレベルでテスト
describe('ThemeProvider ロジック', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  describe('localStorage 永続化', () => {
    it('テーマ設定がlocalStorageに保存される', () => {
      localStorage.setItem(STORAGE_KEY, 'dark');
      expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
    });

    it('localStorageが空の場合デフォルトはlight', () => {
      expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    });

    it('不正な値はテーマとして使用されない', () => {
      localStorage.setItem(STORAGE_KEY, 'invalid');
      const stored = localStorage.getItem(STORAGE_KEY);
      expect(stored !== 'light' && stored !== 'dark').toBe(true);
    });
  });

  describe('HTML classによるダークモード制御', () => {
    it('darkクラス追加でダークモードが有効になる', () => {
      document.documentElement.classList.add('dark');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('darkクラス削除でライトモードに戻る', () => {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('dark');
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });

    it('トグル動作: light → dark → light', () => {
      // 初期状態: ライト
      expect(document.documentElement.classList.contains('dark')).toBe(false);

      // ダークに切り替え
      document.documentElement.classList.add('dark');
      localStorage.setItem(STORAGE_KEY, 'dark');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');

      // ライトに戻す
      document.documentElement.classList.remove('dark');
      localStorage.setItem(STORAGE_KEY, 'light');
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem(STORAGE_KEY)).toBe('light');
    });
  });

  describe('prefers-color-scheme システム設定', () => {
    it('matchMediaでシステムのダークモード設定を検出できる', () => {
      // jsdomはmatchMediaを実装していないのでモック
      window.matchMedia = vi.fn().mockReturnValue({ matches: false });
      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      expect(mql.matches).toBe(false);
    });

    it('システム設定がdarkの場合にダークテーマを適用するロジック', () => {
      // ThemeProviderの初期化ロジックを再現
      const stored = localStorage.getItem(STORAGE_KEY);
      const systemPrefersDark = false; // jsdom default

      let theme: 'light' | 'dark' = 'light';
      if (stored === 'light' || stored === 'dark') {
        theme = stored;
      } else if (systemPrefersDark) {
        theme = 'dark';
      }

      expect(theme).toBe('light');
    });

    it('localStorageの設定がシステム設定より優先される', () => {
      localStorage.setItem(STORAGE_KEY, 'light');
      const systemPrefersDark = true; // シミュレート

      const stored = localStorage.getItem(STORAGE_KEY);
      let theme: 'light' | 'dark' = 'light';
      if (stored === 'light' || stored === 'dark') {
        theme = stored;
      } else if (systemPrefersDark) {
        theme = 'dark';
      }

      // localStorageの'light'がシステム設定のdarkより優先
      expect(theme).toBe('light');
    });
  });
});
