/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Deep Agents (JavaScript) + React (DPJ). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runAgentNameInterruptAction,
  runChatControlsAction, // ADDED
  runHeadlessInterruptsAction, // ADDED
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runPromptOrError,
  runStateRenderingAction,
  runThreadsDrawerAction,
} from './dpj.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  // Generative UI surfaces (often no assistant text): the keyboard take's surface-as-reply check.
  'genui-surfaces': runKeyboardSendAction,
  'genui-catalogs': runKeyboardSendAction,
  'genui-standard-catalog': runKeyboardSendAction,
  'genui-state-and-actions': runKeyboardSendAction,
  'genui-theming': runKeyboardSendAction,
  'genui-transports': runKeyboardSendAction,
  'genui-markdown-mode': runKeyboardSendAction,
  'tool-based': runPromptOrError,
  slots: runKeyboardSendAction,
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  // HITL Overview / useInterrupt: answer the agent-name interrupt form (doc 2026-12-02).
  'hitl-overview': runAgentNameInterruptAction,
  'use-interrupt': runAgentNameInterruptAction,
  'state-rendering': runStateRenderingAction,
  'chat-controls': runChatControlsAction, // ADDED
  'headless-interrupts': runHeadlessInterruptsAction, // ADDED
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
