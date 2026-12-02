import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { applyAccessibilitySettings } from '../lib/accessibility.js';
import { getPersonaConfig } from '../lib/personas.js';

export const useUserStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      phone: null,
      hasCompletedOnboarding: false,
      name: '',
      persona: null,
      financialMirror: null,
      onboardingAnswers: [],

      setAuthenticated: (phone) => set({ isAuthenticated: true, phone }),
      logout: () => set({
        isAuthenticated: false,
        phone: null,
        name: '',
        financialMirror: null,
        hasCompletedOnboarding: false,
        onboardingAnswers: [],
        persona: null,
      }),

      setName: (name) => set({ name }),
      setPersona: (persona) => {
        const config = getPersonaConfig(persona);
        set({ persona });
        if (config.guardianMode) {
          useThemeStore.getState().setGuardianMode(true);
        }
        if (config.literacyDefault === 'simple') {
          useThemeStore.getState().setSimpleLanguage(true);
        }
        if (config.voiceFirst) {
          useThemeStore.getState().setVoiceEnabled(true);
        }
      },

      setOnboardingAnswer: (questionIndex, answer) => {
        const answers = [...get().onboardingAnswers];
        answers[questionIndex] = answer;
        set({ onboardingAnswers: answers });
      },

      setFinancialMirror: (mirror) => set({
        financialMirror: mirror,
        hasCompletedOnboarding: true,
      }),

      resetOnboarding: () => set({
        hasCompletedOnboarding: false,
        financialMirror: null,
        onboardingAnswers: [],
        persona: null,
      }),
    }),
    {
      name: 'vittguru-user',
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        name: state.name,
        persona: state.persona,
        financialMirror: state.financialMirror,
        onboardingAnswers: state.onboardingAnswers,
      }),
    },
  ),
);

export const useChatStore = create(
  persist(
    (set) => ({
      messages: [],
      isLoading: false,
      activeAgent: 'coordinator',

      addMessage: (message) => set((state) => ({
        messages: [...state.messages, {
          id: Date.now() + Math.random(),
          timestamp: new Date().toISOString(),
          ...message,
        }],
      })),

      setLoading: (isLoading) => set({ isLoading }),
      setActiveAgent: (agent) => set({ activeAgent: agent }),
      clearMessages: () => set({ messages: [] }),
    }),
    {
      name: 'vittguru-chat',
      partialize: (state) => ({ messages: state.messages, activeAgent: state.activeAgent }),
    },
  ),
);

export const useThemeStore = create(
  persist(
    (set, get) => ({
      highContrast: false,
      fontSize: 'normal',
      language: 'en',
      voiceEnabled: false,
      simpleLanguage: false,
      reducedMotion: false,
      guardianMode: false,
      accessibilityPanelOpen: false,
      privacyAcknowledged: false,

      acknowledgePrivacy: () => set({ privacyAcknowledged: true }),

      toggleHighContrast: () => {
        const highContrast = !get().highContrast;
        applyAccessibilitySettings({ ...get(), highContrast });
        set({ highContrast });
      },

      setFontSize: (fontSize) => {
        applyAccessibilitySettings({ ...get(), fontSize });
        set({ fontSize });
      },

      setLanguage: (language) => set({ language }),

      setVoiceEnabled: (voiceEnabled) => set({ voiceEnabled }),
      toggleVoice: () => set((state) => ({ voiceEnabled: !state.voiceEnabled })),

      setSimpleLanguage: (simpleLanguage) => {
        applyAccessibilitySettings({ ...get(), simpleLanguage });
        set({ simpleLanguage });
      },
      toggleSimpleLanguage: () => {
        const simpleLanguage = !get().simpleLanguage;
        applyAccessibilitySettings({ ...get(), simpleLanguage });
        set({ simpleLanguage });
      },

      setReducedMotion: (reducedMotion) => {
        applyAccessibilitySettings({ ...get(), reducedMotion });
        set({ reducedMotion });
      },
      toggleReducedMotion: () => {
        const reducedMotion = !get().reducedMotion;
        applyAccessibilitySettings({ ...get(), reducedMotion });
        set({ reducedMotion });
      },

      setGuardianMode: (guardianMode) => set({ guardianMode }),
      toggleGuardianMode: () => set((state) => ({ guardianMode: !state.guardianMode })),

      setAccessibilityPanelOpen: (accessibilityPanelOpen) => set({ accessibilityPanelOpen }),
      toggleAccessibilityPanel: () => set((state) => ({ accessibilityPanelOpen: !state.accessibilityPanelOpen })),
    }),
    {
      name: 'vittguru-theme',
      partialize: (state) => ({
        highContrast: state.highContrast,
        fontSize: state.fontSize,
        language: state.language,
        voiceEnabled: state.voiceEnabled,
        simpleLanguage: state.simpleLanguage,
        reducedMotion: state.reducedMotion,
        guardianMode: state.guardianMode,
        privacyAcknowledged: state.privacyAcknowledged,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) applyAccessibilitySettings(state);
      },
    },
  ),
);

export const useThreatStore = create((set) => ({
  input: '',
  result: null,
  isAnalyzing: false,

  setInput: (input) => set({ input }),
  setResult: (result) => set({ result, isAnalyzing: false }),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  clearResult: () => set({ result: null, input: '' }),
}));

export const useMoneyToolsStore = create(
  persist(
    (set) => ({
      savingsGoal: null,
      setSavingsGoal: (goal) => set({ savingsGoal: goal }),
      clearSavingsGoal: () => set({ savingsGoal: null }),
    }),
    {
      name: 'vittguru-money-tools',
      partialize: (state) => ({ savingsGoal: state.savingsGoal }),
    },
  ),
);

export const useExpenseStore = create(
  persist(
    (set, get) => ({
      transactions: [],
      addTransaction: (transaction) => set((state) => ({
        transactions: [...state.transactions, {
          id: Date.now() + Math.random(),
          createdAt: new Date().toISOString(),
          ...transaction,
        }],
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((transaction) => transaction.id !== id),
      })),
      clearTransactions: () => set({ transactions: [] }),
      getTransactionsForMonth: (monthKey) => get().transactions.filter(
        (transaction) => transaction.date?.startsWith(monthKey),
      ),
    }),
    {
      name: 'vittguru-expenses',
      partialize: (state) => ({ transactions: state.transactions }),
    },
  ),
);
