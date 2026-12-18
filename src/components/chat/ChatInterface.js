import React, { useEffect, useState, useRef, useCallback } from "react";
import { GcdsLink } from '@gcds-core/components-react';
import FeedbackComponent from "./FeedbackComponent.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ChatOptions from "./ChatOptions.js";
import ExpertFeedbackPanel from "./review/ExpertFeedbackPanel.js";
import PublicFeedbackPanel from "./review/PublicFeedbackPanel.js";
import DownloadPanel from "./review/DownloadPanel.js";
import SearchResultsPanel from "./review/SearchResultsPanel.js";
import UsedChatsPanel from "./review/UsedChatsPanel.js";
import EvalPanel from "./review/EvalPanel.js";
import aiStarsGray from '../../assets/ai-stars-333-90.png';
import aiStarsBlue from '../../assets/ai-stars-1354ec-90.png';
import { getCitationUrl } from '../../utils/getCitationUrl.js';
import { buildConversationCopyText } from '../../utils/chat/answerCopyText.js';
import StatusMessage from '../admin/StatusMessage.js';
import { formatNumber } from '../../utils/numberFormat.js';
import { buildReadableLocationLabel } from '../../utils/citationAriaLabel.js';
import { useHasAnyRole } from '../RoleBasedUI.js';
import { CanadaCaAccessibleLabel } from '../../utils/pronounceCanadaCa.js';
import { buildAnswerNumberLabel } from '../../hooks/useAnswerNumberLabel.js';
import { getAnswerLanguage, toLangAttr } from '../../utils/answerLanguage.js';
import { detectUrlLanguage } from '../../utils/dashboard/urlLanguage.js';
import { useTranslations } from '../../hooks/useTranslations.js';
import { useActiveScenarioOverride } from '../../hooks/chat/useActiveScenarioOverride.js';
import ScenarioSubmitInstructions from '../scenario/ScenarioSubmitInstructions.js';
import ScenarioOverrideBanner from './ScenarioOverrideBanner.js';

// How long the Copy button shows "Copied" before going back to "Copy".
const COPY_OUTCOME_MS = 3000;
const MAX_CHARS = 260; //updated from 400 down to 260 after first public trial -96% used 150 chars or less, longer questions were manipulative and unclear

const ChatInterface = ({
  messages,
  inputText,
  isLoading,
  textareaKey,
  handleInputChange,
  handleSendMessage,
  handleReload,
  handleAIToggle,
  workflowSelection,
  handleWorkflowChange,
  handleReferringUrlChange,
  formatAIResponse,
  modelSelection,
  selectedSearch,
  handleSearchToggle,
  referringUrl,
  chatCreatedAt,
  turnCount,
  showFeedback,
  displayStatus,
  currentDepartment,
  currentTopic,
  MAX_CONVERSATION_TURNS,
  t,
  lang,
  adminLang,
  extractSentences,
  chatId,
  readOnly = false,
  userLeftChatRef,
  onExpertFeedbackChange,
  onExpertFeedbackSaved,
  thankYouMessageId,
  onThankYouDismissed,
  reappearedFeedback,
  announceToLiveRegion,
}) => {
  // Add safeT helper function
  const safeT = useCallback(
    (key) => {
      const result = t(key);
      return typeof result === "object" && result !== null
        ? result.text
        : result;
    },
    [t]
  );

  // effectiveAdminLang/adminT/safeAdminT: a second, separately-resolved
  // translator for the review-mode-only "admin chrome" around the
  // transcript - the department wrapper's review panels
  // (ExpertFeedbackPanel/PublicFeedbackPanel/DownloadPanel/UsedChatsPanel/
  // EvalPanel/FeedbackComponent), and the Chat ID/Referring URL/Date labels.
  // `lang` above is the chat's own language (what the end user actually saw
  // - official-languages.md Rule 2); this is the reviewing admin's own
  // current UI language instead. `adminLang` is only ever set by
  // ChatAppContainer.js in review mode and otherwise defaults to `lang`, so
  // live-chat behaviour is unchanged. Resolved once here rather than
  // `adminLang || lang` at every call site below.
  const effectiveAdminLang = adminLang || lang;
  const { t: adminT } = useTranslations(effectiveAdminLang);
  // Admin/partner testing via ChatOptions cares about the exact URL they
  // applied, not the shortened public-facing display — same role gate
  // ChatOptions itself uses for that panel.
  const isAdminOrPartner = useHasAnyRole(['admin', 'partner']);
  const safeAdminT = useCallback(
    (key) => {
      const result = adminT(key);
      return typeof result === "object" && result !== null
        ? result.text
        : result;
    },
    [adminT]
  );

  // "Copy": every answered question and its answer, plus the chat ID,
  // as plain text. Success: the button itself shows a checkmark and "Copied"
  // for a few seconds, then goes back to "Copy" (its accessible name
  // follows the visible label, as VectorPage's StableLabel buttons do).
  // Failure: a red message under the button, cleared by the next click or
  // key press elsewhere. Screen readers hear both outcomes through the
  // chat's own live region (ChatAppContainer's announceToLiveRegion).
  // messageId ties the outcome to the answer the button sat under, so it
  // doesn't follow the button to the next one.
  const [copyStatus, setCopyStatus] = useState(null); // { messageId, ok }
  const copyResetTimerRef = useRef(null);
  useEffect(() => () => clearTimeout(copyResetTimerRef.current), []);
  const handleCopyConversation = async (messageId) => {
    const text = buildConversationCopyText({
      messages,
      chatId,
      questionLabel: safeT("homepage.chat.copyConversation.questionLabel"),
      answerLabel: safeT("homepage.chat.copyConversation.answerLabel"),
      citationHeading: safeT("homepage.chat.citation.heading"),
      chatIdLabel: safeT("homepage.chat.chatId"),
    });
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      ok = false;
    }
    setCopyStatus({ messageId, ok });
    clearTimeout(copyResetTimerRef.current);
    if (ok) copyResetTimerRef.current = setTimeout(() => setCopyStatus(null), COPY_OUTCOME_MS);
    announceToLiveRegion?.(ok
      ? safeT("homepage.chat.copyConversation.copied")
      : safeT("homepage.chat.copyConversation.error"));
  };
  // The failure message clears on the next click or key press anywhere
  // outside the copy area (button + message; same catch-all as
  // ScenarioOverridesPage's copy status). A ref, so the listeners are
  // attached once.
  const copyAreaRef = useRef(null);
  useEffect(() => {
    const clearIfOutside = (event) => {
      if (copyAreaRef.current?.contains(event.target)) return;
      setCopyStatus((current) => (current && !current.ok ? null : current));
    };
    document.addEventListener('click', clearIfOutside);
    document.addEventListener('keydown', clearIfOutside);
    return () => {
      document.removeEventListener('click', clearIfOutside);
      document.removeEventListener('keydown', clearIfOutside);
    };
  }, []);

  // Add truncateURL helper function
  const truncateURL = useCallback((url) => {
    if (!url) return '';
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace(/^www\./, '');
      // Real path segments only (filter(Boolean) drops the empty strings
      // split('/') leaves for a leading/trailing slash) — the previous
      // version always appended "/.../{lastSegment}" even for a bare domain
      // with no path at all, producing a fake "domain/.../ " with nothing
      // actually elided.
      const segments = urlObj.pathname.split('/').filter(Boolean);

      if (segments.length === 0) {
        return domain;
      }
      if (segments.length === 1) {
        return `${domain}/${segments[0]}`;
      }
      // Only genuinely worth eliding the middle once there's more than one
      // segment to hide.
      return `${domain}/.../${segments[segments.length - 1]}`;
    } catch (error) {
      console.error('Invalid URL:', error);
      return url;
    }
  }, []);

  // Add formatChatDate helper function
  const formatChatDate = useCallback((isoDateString) => {
    if (!isoDateString) return '';
    try {
      // Extract YYYY-MM-DD from ISO 8601 format
      return isoDateString.substring(0, 10);
    } catch (error) {
      console.error('Invalid date format:', error);
      return isoDateString;
    }
  }, []);

  const [isTextareaFocused, setIsTextareaFocused] = useState(false);
  const prevIsLoadingRef = useRef(false);
  const lastAIMessageRef = useRef(null);
  const lastErrorRef = useRef(null);
  const loadingContainerRef = useRef(null);
  const [charCount, setCharCount] = useState(0);
  const [charCountAlert, setCharCountAlert] = useState("");
  const textareaRef = useRef(null);
  const charCountAlertTimer = useRef(null);

  // Function to focus textarea when skip button is clicked
  const focusTextarea = () => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  // GCDS elements (gcds-header/gcds-footer/gcds-breadcrumbs/gcds-notice in
  // App.js, plus gcds-details/gcds-notice on the homepage, and any others
  // added later) are Stencil web components that hydrate asynchronously. If
  // any are still settling when we call focus(), VoiceOver's automatic
  // read-from-top on page load isn't interrupted and just reads straight
  // through the textarea instead of landing on it. Wait for every gcds-*
  // element in the DOM to report itself hydrated (componentOnReady, the
  // standard Stencil per-instance readiness API) before focusing, with a
  // hard cap so a slow/broken component can't block focus indefinitely.
  // Matched by tag-name prefix rather than a hand-maintained list — a
  // hardcoded list silently misses new/existing gcds-* elements.
  useEffect(() => {
    let cancelled = false;
    let fallbackId;

    const focusNow = () => {
      if (!cancelled && textareaRef.current) {
        textareaRef.current.focus();
      }
    };

    // Group by tag in one pass — custom-element upgrade applies to the same
    // DOM node reference, so there's no need to re-query per tag once we
    // already have the elements.
    const elementsByTag = new Map();
    Array.from(document.querySelectorAll('*')).forEach((el) => {
      const tag = el.tagName.toLowerCase();
      if (!tag.startsWith('gcds-')) return;
      if (!elementsByTag.has(tag)) elementsByTag.set(tag, []);
      elementsByTag.get(tag).push(el);
    });

    const hydrated = elementsByTag.size
      ? Promise.all(
        Array.from(elementsByTag.entries()).map(([tag, elements]) =>
          // Wait for the tag's Stencil bundle to register before touching
          // componentOnReady — an element present in the DOM but not yet
          // upgraded won't have that method yet.
          customElements.whenDefined(tag).then(() =>
            Promise.all(
              elements
                .filter((el) => typeof el.componentOnReady === 'function')
                .map((el) => el.componentOnReady())
            )
          )
        )
      )
      : Promise.resolve();

    // onRejected = focusNow too, so a rejected componentOnReady() still
    // falls through to focusing instead of silently doing nothing.
    Promise.race([
      hydrated,
      new Promise((resolve) => { fallbackId = setTimeout(resolve, 500); }),
    ]).then(focusNow, focusNow);

    return () => {
      cancelled = true;
      clearTimeout(fallbackId);
    };
  }, []);

  // Manage focus across the loading lifecycle so screen reader users are never
  // stranded on the browser chrome:
  //   loading starts → focus the loading container (textarea is disabled, focus drops otherwise)
  //   loading ends   → focus the new AI message to read response in document order
  //                    (skipped if user navigated away — ChatAppContainer handles notification)
  useEffect(() => {
    if (!prevIsLoadingRef.current && isLoading) {
      setIsTextareaFocused(false);
      if (loadingContainerRef.current) {
        loadingContainerRef.current.focus();
      }
    } else if (prevIsLoadingRef.current && !isLoading) {
      if (!userLeftChatRef.current) {
        if (lastErrorRef.current) {
          lastErrorRef.current.focus();
        } else if (lastAIMessageRef.current) {
          lastAIMessageRef.current.focus();
        }
      }
    }
    prevIsLoadingRef.current = isLoading;
  }, [isLoading]);

  useEffect(() => {
    const textarea = document.querySelector("#message");
    const button = document.querySelector(".btn-primary-send");

    // Create loading hint
    const placeholderHint = document.createElement("div");
    placeholderHint.id = "temp-hint";
    placeholderHint.innerHTML = `<p><img 
      src="${aiStarsBlue}" 
      class="ai-icon" 
      width="24" 
      height="24" 
      alt=""
      aria-hidden="true"
    />${safeT("homepage.chat.input.loadingHint")}</p>`;

    if (isLoading) {
      if (textarea) {
        textarea.style.display = "none";
        textarea.parentNode.insertBefore(placeholderHint, textarea);
      }
      if (button) button.style.display = "none";
    } else {
      if (textarea) textarea.style.display = "block";
      const tempHint = document.getElementById("temp-hint");
      if (tempHint) tempHint.remove();
    }

    return () => {
      const tempHint = document.getElementById("temp-hint");
      if (tempHint) tempHint.remove();
    };
  }, [isLoading, t, safeT]);

  // Scroll down button functionality
  // Button visible until footer is visible
  // Scrolls 80% of viewport on click
  useEffect(() => {
    const scrollBtn = document.querySelector('.scroll-down-btn');
    if (!scrollBtn) return;

    const checkScrollableContent = () => {
      // Show after first AI response OR error message (not loading)
      const hasAIResponse = messages.some(m => m.sender === 'ai' && !m.error);
      const hasErrorMessage = messages.some(m => m.error && (m.sender === 'system' || m.sender === 'ai'));

      if ((!hasAIResponse && !hasErrorMessage) || isLoading) {
        scrollBtn.classList.remove('has-scroll');
        return;
      }

      // Check if footer is visible - try input-area bottom first, then gcds-footer__sub top
      // const inputArea = document.querySelector('.input-area');
      const gcdsFooter = document.querySelector('.gcds-footer__sub');

      let isFooterVisible = false;

      // if (inputArea) {
      //   const inputRect = inputArea.getBoundingClientRect();
      //   // Check if bottom of input area is visible - wasn't working reliably so switched to gcds-footer__sub
      //   isFooterVisible = inputRect.bottom >= 0 && inputRect.bottom <= window.innerHeight;
      // }

      // If input area bottom not visible, check gcds-footer__sub top
      if (!isFooterVisible && gcdsFooter) {
        const footerRect = gcdsFooter.getBoundingClientRect();
        // Check if top of footer is visible
        isFooterVisible = footerRect.top >= 0 && footerRect.top <= window.innerHeight;
      }

      if (isFooterVisible) {
        scrollBtn.classList.remove('has-scroll');
        return;
      }

      // Show button if there's more content below
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollBottom = scrollTop + windowHeight;

      if (scrollBottom < documentHeight - 50) {
        scrollBtn.classList.add('has-scroll');
      } else {
        scrollBtn.classList.remove('has-scroll');
      }
    };

    const scrollDown = (e) => {
      e.preventDefault();
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Same behavior for all: scroll 80% of viewport
      const targetScroll = currentScroll + (viewportHeight * 0.8);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTo = Math.min(targetScroll, maxScroll);

      window.scrollTo({
        top: scrollTo,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    };

    // Unreachable in practice: the button is tabIndex="-1" (deliberately
    // mouse-only, see the JSX below), so it never receives keyboard focus
    // and this handler never fires. Left in place in case that changes.
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollDown(e);
      }
    };

    scrollBtn.addEventListener('click', scrollDown);
    scrollBtn.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', checkScrollableContent);
    window.addEventListener('resize', checkScrollableContent);

    checkScrollableContent();

    return () => {
      scrollBtn.removeEventListener('click', scrollDown);
      scrollBtn.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', checkScrollableContent);
      window.removeEventListener('resize', checkScrollableContent);
    };
  }, [messages, isLoading]);

  // Reset icon state when a new turn begins
  useEffect(() => {
    if (turnCount > 0) {
      setIsTextareaFocused(false);
    }
  }, [turnCount]);

  // Reset char count on submission
  useEffect(() => {
    if (isLoading) {
      setCharCount(0);
    }
  }, [isLoading]);

  const getInputCopy = () =>
    turnCount >= 1
      ? t("homepage.chat.input.followUp")
      : t("homepage.chat.input.initial");

  // TOOD is there a difference between paragraphs and sentrences?
  const getLastMessageSentenceCount = () => {
    const lastAiMessage = messages.filter((m) => m.sender === "ai").pop();
    if (
      lastAiMessage &&
      lastAiMessage.interaction &&
      lastAiMessage.interaction.answer
    ) {
      const answer = lastAiMessage.interaction.answer;
      // TODO: this count and the `sentences` passed to FeedbackComponent split
      // the answer themselves and keep blank sentences, so they can count more
      // than the screen shows (answerSentencesByParagraph drops blanks).
      // Feedback is stored by sentence position, so check that before switching.
      if (
        answer.paragraphs &&
        Array.isArray(answer.paragraphs) &&
        answer.paragraphs.length > 0
      ) {
        return answer.paragraphs.reduce(
          (count, paragraph) => count + extractSentences(paragraph).length,
          0
        );
      } else if (answer.content) {
        return extractSentences(answer.content).length;
      }
    }
    return 1;
  };

  const handleTextareaInput = (event) => {
    const textarea = event.target;
    const newCount = textarea.value.length;
    setCharCount(newCount);
    handleInputChange(event);

    if (newCount > MAX_CHARS) {
      clearTimeout(charCountAlertTimer.current);
      charCountAlertTimer.current = setTimeout(() => {
        setCharCountAlert(
          safeT("homepage.chat.messages.characterLimit")
            .replace("{count}", Math.max(1, newCount - MAX_CHARS))
            .replace("{unit}", newCount - MAX_CHARS === 1
              ? safeT("homepage.chat.messages.character")
              : safeT("homepage.chat.messages.characters"))
        );
        setTimeout(() => setCharCountAlert(""), 1000);
      }, 500);
    } else {
      setCharCountAlert("");
    }

    // Auto-resize
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      if (event.shiftKey) return;

      if (charCount > MAX_CHARS) {
          event.preventDefault();
          setCharCountAlert("");
          setTimeout(() => {
            setCharCountAlert(safeT("homepage.chat.buttons.sendDisabledTooLong"));
          }, 50);
          return;
        }

        if (inputText.trim().length === 0) {
          event.preventDefault();
          return;
        }

      event.preventDefault();
      handleSendMessage(event);
    }
  };

  const handleTextareaClick = () => {
    setIsTextareaFocused(true);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleTextareaBlur = () => {
    setIsTextareaFocused(false);
  };

  const handleTextareaFocus = () => {
    setIsTextareaFocused(true);
  };

  const inputCopy = getInputCopy();

  // Single source of truth for whether the conversation-log section/heading
  // pair renders — the <section>'s aria-labelledby and the <h2> it points at
  // must agree, or the section can end up pointing at an ID that doesn't exist.
  const hasMessages = messages.length > 0;

  // A readable department/page label for screen readers, instead of the
  // visual "domain/.../file.html" truncation (its literal dots and slashes
  // don't read as an ellipsis to a screen reader).
  const referringUrlAriaLabel = referringUrl
    ? `${safeT("homepage.chat.input.referringPage")} ${buildReadableLocationLabel(referringUrl, lang) || truncateURL(referringUrl)}`
    : '';

  // Full URL for admin/partner (testing via ChatOptions cares about the
  // exact value applied); shortened domain/.../file display for everyone
  // else, same as before.
  const displayedReferringUrl = isAdminOrPartner ? referringUrl : truncateURL(referringUrl);

  // Live-chat referring-URL banner: shown at the top once the first message
  // has been sent, or above the textarea before that (see the two render
  // sites below) — same markup either way, so it's defined once here rather
  // than duplicated at both call sites.
  const liveReferringUrlBanner = referringUrl ? (
    <span className="referring-url-label mb-300" id="displayReferringURL" aria-label={referringUrlAriaLabel}>
      <b>{safeT("homepage.chat.input.referringPage")}</b> {displayedReferringUrl}
    </span>
  ) : null;

  // Once the conversation is underway, the persistent banner above already
  // carries id="displayReferringURL" (the aria-describedby target), so this
  // near-compose-box copy — shown only while composing a follow-up — can't
  // reuse that id without duplicating it in the DOM. It's aria-hidden since
  // the accessible description is already announced via the persistent one.
  const composeBoxReferringUrlEcho = referringUrl ? (
    <span className="referring-url-label mb-300" aria-hidden="true">
      <b>{safeT("homepage.chat.input.referringPage")}</b> {displayedReferringUrl}
    </span>
  ) : null;

  // Issue #1048: only relevant to live testing, not the read-only chat
  // review view (ChatViewer/EvalPanel etc. render historical chats, where a
  // "you're testing a local override" warning wouldn't make sense).
  const { activeOverride } = useActiveScenarioOverride({ enabled: !readOnly });

  // Everything from the testing-notice banner through the chat itself down to
  // the "how to submit" instructions, in document order. Extracted to a
  // variable (rather than inlined below) so it can be rendered either
  // wrapped in .scenario-override-wrapper (live chat) or bare (readOnly
  // review, which never has an activeOverride — see the hook call above).
  const chatBody = (
    <>
      {/* Show referring URL at the top: always for review mode, and once the
          first message has been sent for the live chat (before that, it's
          shown above the textarea instead, as context for the message being composed).
          messages.length (not turnCount) is the trigger since turnCount only
          increments on a successful AI response, not on submission itself. */}
      {referringUrl && (readOnly || messages.length > 0) && (
        readOnly ? (
          <span className="referring-url-label mb-300">
            {/* Admin-facing label (review mode only) - follows the admin's own
                toggle language, same as every other piece of review chrome
                (adminT). The URL itself is real content from the user's
                actual page, split the same way as CountTable.js's citation
                links: GcdsLink's own `lang` drives its "(opens in a new
                tab)" hint (admin chrome, effectiveAdminLang), while the
                nested span carries the URL's own detected language
                (detectUrlLanguage) so the text itself is pronounced
                correctly regardless of the admin's current UI language. */}
            <b>{safeAdminT("homepage.chat.input.referringURL")}</b>{" "}

            <GcdsLink href={referringUrl}
              target="_blank"
              lang={effectiveAdminLang}
            >
              <span lang={detectUrlLanguage(referringUrl, lang)}>{referringUrl}</span>
            </GcdsLink>
          </span>
        ) : (
          liveReferringUrlBanner
        )
      )}
      <section aria-labelledby={hasMessages ? "chat-section-heading" : undefined}>
        {hasMessages && (
          <h2 id="chat-section-heading" className="sr-only">
            {safeT("homepage.chat.section.heading")}
          </h2>
        )}
        {/* role="log" marks this as a conversation-history landmark for
            assistive tech. aria-live="off" deliberately suppresses the
            auto-announce-new-entries behaviour role="log" implies — new
            messages/errors already get explicit focus (see the loading
            lifecycle effect above), so a live-region announcement on top of
            that would double up. */}
        <div className="message-list" role="log" aria-live="off">
        {(() => {
          const nonErrorAIMessages = messages.filter(m => m.sender === "ai" && !m.error);
          // Every real question the user sent, whether it got a successful answer
          // or an error reply. A user bubble that is itself error:true (blocked
          // redaction) is excluded — that case already carries its own sr-only
          // "Warning" heading, so it doesn't need a numbered one too.
          const sequenceableUserMessages = messages.filter(m => m.sender === "user" && !m.error);

          // Pair each such question with the answer index (in nonErrorAIMessages)
          // of the AI reply that immediately follows it, only if that reply
          // succeeded. Built once, in a single forward pass, so the heading
          // below never has to guess: it either has a real paired answer number
          // or it doesn't — and when it doesn't, isPendingAnswer (below) tells
          // the heading whether that's because a reply is still in flight or
          // because it genuinely never got one.
          const pairedAnswerIndexByUserId = {};
          let pendingUserId = null;
          for (const m of messages) {
            if (m.sender === "user") {
              pendingUserId = m.error ? null : m.id;
            } else if (m.sender === "ai" && pendingUserId !== null) {
              if (!m.error) {
                pairedAnswerIndexByUserId[pendingUserId] = nonErrorAIMessages.findIndex(x => x.id === m.id);
              }
              pendingUserId = null;
            }
          }

          return messages.map((message) => {
          const isLastAIMessage =
            message.sender === "ai" &&
            !message.error &&
            message.id === nonErrorAIMessages[nonErrorAIMessages.length - 1]?.id;
          const aiAnswerIndex = (message.sender === "ai" && !message.error)
            ? nonErrorAIMessages.findIndex(m => m.id === message.id)
            : null;
          // "Answer N" only means something to an evaluating admin when
          // there's more than one AI answer in the chat to distinguish —
          // with just one, it's noise on every review panel title. Only
          // affects the visible review-panel labels below; the sr-only
          // landmark headings elsewhere in this render still use
          // aiAnswerIndex directly, since those serve SR navigation
          // regardless of how many answers exist.
          const reviewAnswerNumber = (aiAnswerIndex !== null && nonErrorAIMessages.length > 1)
            ? aiAnswerIndex + 1
            : undefined;
          const { answerText: departmentAnswerText } = buildAnswerNumberLabel(
            adminT,
            aiAnswerIndex !== null ? aiAnswerIndex + 1 : undefined
          );
          const userQuestionIndex = (message.sender === "user" && !message.error)
            ? sequenceableUserMessages.findIndex(m => m.id === message.id)
            : null;
          const citationUrl = getCitationUrl(message.interaction);
          // Computed once per message rather than inline at each
          // FeedbackComponent call site below (review-mode and live-chat
          // both need it) - same fallback chain, just no longer duplicated
          // verbatim. Optional chaining here (unlike the old inline
          // versions) since this now also runs for user-sender messages,
          // which never carry `.interaction`.
          const englishQuestion = message.interaction?.answer?.englishQuestion || message.interaction?.question?.englishQuestion || '';
          const copiedHere = copyStatus?.messageId === message.id && copyStatus.ok;
          const copyFailedHere = copyStatus?.messageId === message.id && !copyStatus.ok;
          const showCopy = !readOnly && !isLoading && isLastAIMessage && !!message.interaction?.answer;
          const isLastErrorMessage =
            message.error && message.id === messages[messages.length - 1]?.id;
          // While the AI is still generating a reply, the most recent question
          // has no paired answer yet — that's not the same as "not answered"
          // (which means the reply failed or never came). Don't announce a
          // pending question as unanswered.
          const isPendingAnswer = isLoading &&
            sequenceableUserMessages[sequenceableUserMessages.length - 1]?.id === message.id;
          return (
          <React.Fragment key={`message-${message.id}`}>
          <div
            id={message.id ? `interactionId${message.id}` : undefined}
            className={`message ${message.sender}`}
            ref={isLastAIMessage ? lastAIMessageRef : null}
            tabIndex={isLastAIMessage ? -1 : undefined}
          >
            {message.sender === "user" ? (
              <div
                className={`user-message-box ${message.redactedText?.includes("XXX") ? "privacy-box" : message.redactedText?.includes("###") ? "redacted-box" : ""}`}
              >
                {userQuestionIndex !== null && (
                  <h3 className="sr-only">
                    {pairedAnswerIndexByUserId[message.id] !== undefined || isPendingAnswer
                      ? `${safeT("homepage.chat.messages.yourQuestionLabel")} ${formatNumber(userQuestionIndex + 1, lang)}`
                      : `${safeT("homepage.chat.messages.yourQuestionLabel")} ${formatNumber(userQuestionIndex + 1, lang)} ${safeT("homepage.chat.messages.notAnsweredLabel")}`}
                  </h3>
                )}
                <p
                  className={message.redactedText?.includes("XXX") ? "privacy-message" : message.redactedText?.includes("###") ? "redacted-message" : ""}
                  {...(message.redactedText?.includes("###") && {
                    "aria-hidden": "true",
                  })}
                  // Real detected language, not collapsed to English - this is
                  // the actual conversation transcript (what the end user
                  // typed), not an admin/eval tool. `message.questionLanguage`
                  // (not `message.interaction`, which a user-sender message
                  // never carries - see ChatAppContainer.js/HomePage.js) is
                  // the same detected language the answer bubble tags itself
                  // with via getAnswerLanguage(message.interaction), just
                  // pre-resolved to a plain string at attach-time since the
                  // two sides of one interaction share it. See
                  // docs/coding-agent-docs/official-languages.md for why this
                  // differs from the collapse-to-English rule used in the
                  // eval/dashboard tools.
                  lang={toLangAttr(message.questionLanguage)}
                >
                  {message.text}
                </p>
              </div>
            ) : (
              <>
                {message.error ? (
                  message.isBlockedError ? (
                    <div
                      className="error-message-box blocked-error-box"
                      ref={isLastErrorMessage ? lastErrorRef : null}
                      tabIndex={isLastErrorMessage ? -1 : undefined}
                    >
                      <h3 className="sr-only">
                        {safeT("homepage.chat.messages.warning")}
                      </h3>
                      <p className="redacted-preview">
                        {safeT("homepage.chat.messages.blockedMessage")}
                      </p>
                      <p className="error-message">
                        {message.text}
                      </p>
                    </div>
                  ) : message.isRedactionError && message.redactedText ? (
                    <div
                      className={`error-message-box ${message.redactedText?.includes("XXX") ? "privacy-error-box" : "error-box"}`}
                      ref={isLastErrorMessage ? lastErrorRef : null}
                      tabIndex={isLastErrorMessage ? -1 : undefined}
                    >
                      <h3 className="sr-only">
                        {safeT("homepage.chat.messages.warning")}
                      </h3>
                      <p className="sr-only">{safeT("homepage.chat.messages.yourQuestionWas")}</p>
                      <p className="privacy-message">{message.redactedText}</p>
                      <p className="privacy-preview">
                        <FontAwesomeIcon icon="fa-circle-exclamation" aria-hidden="true" />{" "}
                        {safeT("homepage.chat.messages.privacyMessage")}
                      </p>
                      <p className="privacy-error-message">
                        {message.text}
                      </p>
                    </div>
                  ) : message.isSessionTimeout ? (
                    <div
                      className="limit-reached-message"
                      ref={isLastErrorMessage ? lastErrorRef : null}
                      tabIndex={isLastErrorMessage ? -1 : undefined}
                    >
                      <h3 className="sr-only">
                        {safeT("homepage.chat.messages.sessionTimeoutHeading")}
                      </h3>
                      <p>{message.text}</p>
                      <button
                        onClick={handleReload}
                        className="btn-primary visible"
                        aria-label={safeT("homepage.chat.buttons.reloadSessionAriaLabel")}
                      >
                        {safeT("homepage.chat.buttons.reload")}
                      </button>
                    </div>
                  ) : (
                    <div
                      className="error-message-box error-box"
                      ref={isLastErrorMessage ? lastErrorRef : null}
                      tabIndex={isLastErrorMessage ? -1 : undefined}
                    >
                      <h3 className="sr-only">
                        {safeT("homepage.chat.messages.errorHeading")}
                      </h3>
                      <p className="error-message">
                        {message.searchUrl && (
                          <>
                            <FontAwesomeIcon icon="fa-circle-exclamation" aria-hidden="true" />{" "}
                          </>
                        )}
                        <strong>{message.text}</strong>
                      </p>
                      {message.searchUrl && (
                        <>
                          <p className="error-message">
                            {safeT("homepage.chat.messages.shortQueryDetails")}
                          </p>
                          <p className="error-message">
                            {/* Link accessible name must stay one atomic string, so the
                                appended search query is folded into `text` rather than
                                rendered as a separate sibling node. */}
                            <CanadaCaAccessibleLabel
                              as="a"
                              href={message.searchUrl}
                              text={
                                message.searchQuery
                                  ? `${safeT("homepage.chat.messages.shortQuerySearch")} "${message.searchQuery}"`
                                  : safeT("homepage.chat.messages.shortQuerySearch")
                              }
                              lang={lang}
                            />
                          </p>
                        </>
                      )}
                    </div>
                  )
                ) : (
                  <div className="ai-message-bubble">
                    {aiAnswerIndex !== null && (
                      <h3 className="sr-only">
                        {`${safeT("homepage.chat.messages.responseLabel")} ${formatNumber(aiAnswerIndex + 1, lang)}`}
                      </h3>
                    )}
                    {formatAIResponse(message.aiService, message)}

                    {/* Show which department(s) this turn was assigned to, in review mode, wrapping the "How was this answer?" feedback tool */}
                    {readOnly &&
                      message.sender === "ai" &&
                      !message.error &&
                      message.interaction && (
                        <div className="department-feedback-wrapper">
                          <h3 className="sr-only">
                            {departmentAnswerText ? `${departmentAnswerText} - ` : ""}
                            {message.interaction.context?.department ||
                              safeAdminT("homepage.chat.review.noDepartment")}
                          </h3>
                          <p className="department-label-text font-size-text-xsm-nr mb-200" aria-hidden="true">
                            <b>
                              {message.interaction.context?.department ||
                                safeAdminT("homepage.chat.review.noDepartment")}
                            </b>
                          </p>
                          {caches &&
                            message.interaction.answer.answerType !== "question" &&
                            // Stays for the just-saved one, so its "Thank you"
                            // shows above the summary until the next click.
                            (!message.interaction.expertFeedback ||
                              thankYouMessageId === message.id) && (
                              <FeedbackComponent
                                lang={effectiveAdminLang}
                                sentences={
                                  extractSentences(message.interaction.answer.content) ||
                                  []
                                }
                                sentenceCount={
                                  extractSentences(message.interaction.answer.content)
                                    .length
                                }
                                // Same EN/FR-official-languages display rule (shown
                                // as-is; non-EN/FR collapses to English) as
                                // ExpertFeedbackPanel.js/ChatDashboardPage.js -
                                // getAnswerLanguage handles
                                // both the live and persisted data shapes.
                                questionLanguage={getAnswerLanguage(message.interaction)}
                                // TODO(sentence-pairing-risk): see the
                                // resolveDisplayContent TODO in
                                // answerLanguage.js - sentences/sentencesEnglish
                                // are paired purely by array index with no
                                // enforced guarantee of matching segmentation.
                                sentencesEnglish={
                                  message.interaction.answer.englishAnswer
                                    ? extractSentences(message.interaction.answer.englishAnswer)
                                    : []
                                }
                                englishQuestion={englishQuestion}
                                chatId={chatId}
                                userMessageId={message.id}
                                answerNumber={reviewAnswerNumber}
                                citationUrl={citationUrl}
                                department={message.interaction.context?.department}
                                showSkipButton={false}
                                onSkip={focusTextarea}
                                skipButtonLabel={safeT(
                                  "homepage.chat.textarea.ariaLabel.skipfo"
                                )}
                                onExpertFeedbackChange={(expertFeedback) =>
                                  onExpertFeedbackSaved?.(message.id, expertFeedback)
                                }
                                onThankYouDismissed={onThankYouDismissed}
                                // Only set for the one message whose expert
                                // feedback was just deleted - tells
                                // FeedbackComponent to move focus into
                                // itself, since it just reappeared in place
                                // of ExpertFeedbackPanel's summary and the
                                // Delete button that had focus is now gone
                                // from the DOM.
                                reappearedAfterDeleteNonce={
                                  reappearedFeedback?.messageId === message.id
                                    ? reappearedFeedback.nonce
                                    : undefined
                                }
                              />
                            )}
                          <div className="inline-review-panels">
                            <ExpertFeedbackPanel
                              message={message}
                              extractSentences={extractSentences}
                              t={adminT}
                              lang={effectiveAdminLang}
                              answerNumber={reviewAnswerNumber}
                              citationUrl={citationUrl}
                              department={message.interaction.context?.department}
                              onDeleted={() => onExpertFeedbackChange?.(message.id, undefined)}
                              onUpdated={(expertFeedback) => onExpertFeedbackChange?.(message.id, expertFeedback)}
                            />
                            <PublicFeedbackPanel
                              message={message}
                              extractSentences={extractSentences}
                              t={adminT}
                              answerNumber={reviewAnswerNumber}
                            />
                            <DownloadPanel message={message} t={adminT} lang={effectiveAdminLang} answerNumber={reviewAnswerNumber} />
                            <SearchResultsPanel message={message} t={adminT} lang={effectiveAdminLang} chatLang={lang} answerNumber={reviewAnswerNumber} />
                            {/* lang stays the CURRENT chat's own language here, not adminLang -
                                it routes buildChatReviewHref to a DIFFERENT matched chat, which
                                has no known pageLanguage of its own available to this panel
                                (UsedChatsPanel.js has the full explanation). adminLang still rides
                                along as the link's adminLang query param, and its translated
                                labels (t) follow the admin's language. */}
                            <UsedChatsPanel message={message} t={adminT} lang={lang} adminLang={effectiveAdminLang} answerNumber={reviewAnswerNumber} />
                            <EvalPanel message={message} t={adminT} lang={effectiveAdminLang} answerNumber={reviewAnswerNumber} />
                          </div>
                        </div>
                      )}

                    {/* Only show feedback for the last message if not in review mode */}
                    {!readOnly &&
                      message.id === messages[messages.length - 1].id &&
                      showFeedback &&
                      !message.error &&
                      message.interaction.answer.answerType !== "question" && (
                        <FeedbackComponent
                          lang={lang}
                          sentenceCount={getLastMessageSentenceCount()}
                          sentences={
                            message.interaction.answer.paragraphs
                              ? message.interaction.answer.paragraphs.flatMap(
                                (paragraph) => extractSentences(paragraph)
                              )
                              : []
                          }
                          questionLanguage={getAnswerLanguage(message.interaction)}
                          sentencesEnglish={
                            message.interaction.answer.englishAnswer
                              ? extractSentences(message.interaction.answer.englishAnswer)
                              : []
                          }
                          englishQuestion={englishQuestion}
                          chatId={chatId}
                          userMessageId={message.id}
                          answerNumber={reviewAnswerNumber}
                          citationUrl={citationUrl}
                          showSkipButton={
                            !readOnly &&
                            turnCount < MAX_CONVERSATION_TURNS &&
                            !isLoading
                          }
                          onSkip={focusTextarea}
                          skipButtonLabel={safeT(
                            "homepage.chat.textarea.ariaLabel.skipfo"
                          )}
                        />
                      )}

                    {/* Chat ID last: a technical footnote, not something a screen
                        reader user should hit before the feedback/review options above.
                        Under the newest answer, "Copy" follows it on the same line,
                        the same height: the button copies every question and answer
                        so far, plus this ID. Live conversation only: not in review mode
                        (ChatViewer), which has its own tools. Gone while the next answer
                        loads, like the feedback: a copy outcome would share the chat's
                        live region with the loading updates. */}
                    {message.sender === "ai" && !message.error && chatId && (
                      <div className="answer-footer" ref={showCopy ? copyAreaRef : undefined}>
                        <div className="answer-footer-row">
                          <div className="chat-id">
                            <p className="font-size-text-xxs-nr">
                              {safeAdminT("homepage.chat.chatId")}: {chatId}
                            </p>
                          </div>
                          {showCopy && (
                            <button
                              type="button"
                              className="btn-secondary-xs"
                              onClick={() => handleCopyConversation(message.id)}
                            >
                              {/* Both labels stacked in one spot, so the button
                                  keeps the width of the longer one. */}
                              <span className="canada-ca-stable-label">
                                <span aria-hidden={copiedHere ? "true" : undefined}>
                                  <FontAwesomeIcon icon={["far", "clipboard"]} aria-hidden="true" />{" "}
                                  {safeT("homepage.chat.copyConversation.button")}
                                </span>
                                <span aria-hidden={copiedHere ? undefined : "true"}>
                                  <FontAwesomeIcon icon={["fas", "check"]} aria-hidden="true" />{" "}
                                  {safeT("homepage.chat.copyConversation.buttonCopied")}
                                </span>
                              </span>
                            </button>
                          )}
                        </div>
                        {/* Copy failure only. Box styling only: announce={false}
                            because the chat's own live region announces it. */}
                        {copyFailedHere && (
                          <StatusMessage
                            variant="error"
                            announce={false}
                            message={safeT("homepage.chat.copyConversation.error")}
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Show referring URL only for the first AI message with review panels */}
                {readOnly &&
                  message.sender === "ai" &&
                  !message.error &&
                  message.interaction &&
                  messages.findIndex(m => m.sender === "ai" && !m.error && m.interaction) === messages.findIndex(m => m.id === message.id) && (
                    <div
                      style={{
                        padding: "0.75rem",
                        marginTop: "0.5rem",
                        marginBottom: "0.5rem",
                        backgroundColor: "#f5f5f5",
                        borderLeft: "4px solid #26374a",
                        fontSize: "0.9rem"
                      }}
                    >
                      <strong>{adminT("homepage.chat.review.referringUrl")}</strong>{" "}
                      {referringUrl ? (
                        // Same split as CountTable.js's citation links: GcdsLink's own
                        // `lang` drives its auto-generated "(opens in a new tab)" hint,
                        // which is admin chrome and should announce in the admin's own
                        // language - while the URL text itself is real content from the
                        // user's actual page, tagged with its own detected language
                        // (detectUrlLanguage) so it's pronounced correctly regardless of
                        // what the admin dashboard happens to be set to.
                        <GcdsLink
                          href={referringUrl}
                          target="_blank"
                          lang={effectiveAdminLang}
                          className="url-break-all"
                        >
                          <span lang={detectUrlLanguage(referringUrl, lang)}>{referringUrl}</span>
                        </GcdsLink>
                      ) : (
                        <span style={{ color: "#666" }}>{adminT('reviewPanels.none')}</span>
                      )}
                    </div>
                  )}

              </>
            )}
          </div>
          </React.Fragment>
          );
        });
        })()}

        {isLoading && (
          <>
            <div
              key="loading"
              className="loading-container"
              ref={loadingContainerRef}
              tabIndex={-1}
              // Both phrases in one atomic, focus-triggered announcement — the
              // "AI can make mistakes" disclaimer used to fire as a separate
              // announcement 1s later, which a fast response could interrupt
              // mid-sentence (focus moving to the new answer cuts off whatever
              // the screen reader is currently saying). Firing everything at
              // focus-time (t=0) instead of delaying part of it gives the
              // full announcement the most possible time to finish before
              // anything else can interrupt it.
              aria-label={`${safeT("homepage.chat.messages.moderatingQuestion")}. ${safeT("homepage.chat.input.loadingHint")}`}
            >
              <div className="loading-animation"></div>
              <div className="loading-text">
                {displayStatus && (displayStatus === "thinkingWithContext"
                  ? `${safeT("homepage.chat.messages.thinkingWithContext")}: ${currentDepartment || ""
                  } - ${currentTopic || ""}`
                  : safeT(`homepage.chat.messages.${displayStatus}`))}
              </div>
            </div>
            <div className="loading-hint-text" id="loading-hint">
              <img
                src={aiStarsBlue}
                className="ai-icon"
                width="24"
                height="24"
                alt=""
                aria-hidden="true"
              />
              &nbsp;
              {safeT("homepage.chat.input.loadingHint")}
            </div>
          </>
        )}

        {!readOnly && turnCount >= MAX_CONVERSATION_TURNS && (
          <div key="limit-reached" className="message ai">
            <div className="limit-reached-message">
              <h3 className="sr-only">
                {safeT("homepage.chat.messages.limitReachedHeading")}
              </h3>
              <p>
                {safeT("homepage.chat.messages.limitReached", {
                  count: MAX_CONVERSATION_TURNS,
                })}
              </p>
              <button
                onClick={handleReload}
                className="btn-primary visible"
                aria-label={safeT("homepage.chat.buttons.reloadAriaLabel")}
              >
                {safeT("homepage.chat.buttons.reload")}
              </button>
            </div>
          </div>
        )}
      </div>
      </section>

      {!readOnly && turnCount < MAX_CONVERSATION_TURNS && (
        <section aria-labelledby="chat-input-heading" className="input-area mt-200">
          <h2 id="chat-input-heading" className="sr-only">{safeT("homepage.chat.input.heading")}</h2>
          {!isLoading && (
            <form className="mrgn-tp-xl mrgn-bttm-lg" onSubmit={(e) => { e.preventDefault(); if (!isLoading && inputText.trim()) handleSendMessage(); }}>
              <div className="field-container">
                {/* The accessible-name source for the autofocused textarea (see the
                    mount-time focus effect above) — its name must stay one atomic
                    string. Given an id so the textarea can reference it explicitly
                    via aria-labelledby below (admin/partner sessions prepend
                    admin-mode-hint ahead of it — see that block's comment). */}
                <CanadaCaAccessibleLabel as="label" htmlFor="message" id="message-label" text={inputCopy} lang={lang} />
                <span className="hint-text" id="chat-input-hint">
                  <img
                    src={isTextareaFocused ? aiStarsBlue : aiStarsGray}
                    className="ai-icon"
                    width="28"
                    height="28"
                    alt=""
                    aria-hidden="true"
                  />
                  &nbsp;
                  {safeT("homepage.chat.input.hint")}
                </span>
                {!readOnly && messages.length === 0 && liveReferringUrlBanner}
                {!readOnly && messages.length > 0 && isTextareaFocused && composeBoxReferringUrlEcho}
                {/* HomePage.js's admin-view pill is sighted-only chrome, and the
                    textarea below autofocuses on mount (see the mount-time
                    focus effect above) — a screen reader user's focus lands
                    directly in the textarea and never encounters the pill, so
                    admin/partner mode would otherwise go unannounced. Wired
                    into aria-labelledby, not aria-describedby: AT always
                    announces a focused control's *name* before its
                    *description*, no matter what order the description's own
                    ids are listed in — putting this in aria-describedby (as
                    an earlier version of this fix did) meant "Ask a
                    Canada.ca question" was still announced first regardless.
                    aria-labelledby, by contrast, concatenates every
                    referenced id's text in list order to form the name
                    itself, so listing this ahead of message-label (below)
                    genuinely puts "Admin view..." first. Always rendered
                    when applicable (not conditioned on messages.length like
                    the referring-url banner) since the id must stay in the
                    DOM for as long as it's referenced.

                    Scoped entirely to isAdminOrPartner — the public chat
                    path keeps its plain <label htmlFor> association
                    untouched (aria-labelledby="message-label" alone
                    resolves to the exact same name), so this carries no risk
                    for the public view. The "testing scenario" banner
                    (ScenarioOverrideBanner.js) isn't part of this ordering
                    fix — it announces asynchronously via its own live
                    region, and reliably sequencing it against this
                    focus-time announcement needs a bigger change (delaying
                    autofocus for admin/partner sessions). Deferred pending a
                    decision on that tradeoff. */}
                {!readOnly && isAdminOrPartner && (
                  <span className="sr-only" id="admin-mode-hint">
                    {/* Trailing period is deliberate and sr-only-local, not
                        part of the shared adminViewLabel string (which also
                        feeds HomePage.js's visible pill, where a trailing
                        period isn't wanted). Without it, AT runs this
                        straight into "Ask a Canada.ca question" with no
                        pause between the two concatenated aria-labelledby
                        parts. */}
                    {safeT("homepage.chat.input.adminViewLabel")}.
                  </span>
                )}
                <div className="form-group">
                  <textarea
                    ref={textareaRef}
                    id="message"
                    name="message"
                    key={textareaKey}
                    value={inputText}
                    onChange={handleTextareaInput}
                    onKeyDown={handleKeyPress}
                    onClick={handleTextareaClick}
                    onBlur={handleTextareaBlur}
                    onFocus={handleTextareaFocus}
                    aria-labelledby={
                      !readOnly && isAdminOrPartner
                        ? "admin-mode-hint message-label"
                        : "message-label"
                    }
                    aria-describedby={[
                      "chat-input-hint",
                      !readOnly && referringUrl ? "displayReferringURL" : null,
                    ].filter(Boolean).join(" ")}
                    title={safeT("homepage.chat.textarea.title")}
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className={`btn-primary-send ${inputText.trim().length > 0 && charCount <= MAX_CHARS
                      ? "visible"
                      : ""
                      }`}
                    disabled={
                      isLoading ||
                      charCount > MAX_CHARS ||
                      inputText.trim().length === 0
                    }
                   aria-label={
                      charCount > MAX_CHARS
                        ? safeT("homepage.chat.buttons.sendDisabledTooLong")
                        : safeT("homepage.chat.buttons.send")
                    }
                  >
                    <span className="button-text">
                      {safeT("homepage.chat.buttons.send")}
                    </span>
                    <FontAwesomeIcon
                      className="button-icon"
                      icon="arrow-up"
                      size="md"
                    />
                  </button>
                </div>

                {charCount >= MAX_CHARS - 10 && (
                  <div
                    className={
                      charCount > MAX_CHARS
                        ? "character-limit"
                        : "character-warning"
                    }
                  >
                    <FontAwesomeIcon icon="circle-exclamation" />
                    &nbsp;
                    {charCount > MAX_CHARS
                      ? safeT("homepage.chat.messages.characterLimit")
                        .replace(
                          "{count}",
                          Math.max(1, charCount - MAX_CHARS)
                        )
                        .replace(
                          "{unit}",
                          charCount - MAX_CHARS === 1
                            ? safeT("homepage.chat.messages.character")
                            : safeT("homepage.chat.messages.characters")
                        )
                      : safeT("homepage.chat.messages.characterWarning")
                        .replace("{count}", MAX_CHARS - charCount)
                        .replace(
                          "{unit}",
                          MAX_CHARS - charCount === 1
                            ? safeT("homepage.chat.messages.character")
                            : safeT("homepage.chat.messages.characters")
                        )}
                  </div>
                )}
              </div>
            </form>
          )}
        </section>
      )}
    </>
  );

  // Deliberately outside chatBody/scenario-override-wrapper: the "Options"
  // disclosure (admin/partner model/workflow/referring-URL controls) isn't
  // part of the chat experience the scenario bubble is wrapping — it's a
  // debug panel. The bubble — testing notice, chat, and "return to edit"/
  // "how to submit" — has to end above it, not swallow Options into the
  // same box. Same gating condition it always had (input-area's own
  // `!readOnly && turnCount < MAX_CONVERSATION_TURNS`).
  const chatOptions = !readOnly && turnCount < MAX_CONVERSATION_TURNS && (
    <ChatOptions
      safeT={safeT}
      modelSelection={modelSelection}
      handleAIToggle={handleAIToggle}
      selectedSearch={selectedSearch}
      handleSearchToggle={handleSearchToggle}
      workflowSelection={workflowSelection}
      handleWorkflowChange={handleWorkflowChange}
      referringUrl={referringUrl}
      handleReferringUrlChange={handleReferringUrlChange}
    />
  );

  return (
<div className="chat-container">
      {!readOnly ? (
        <div
          className={`scenario-override-wrapper${activeOverride ? '' : ' scenario-override-wrapper--empty'}`}
        >
          <ScenarioOverrideBanner activeOverride={activeOverride} t={safeT} />
          {chatBody}
          {/* "Return to edit" + "how to submit", below the chat inside the
              same bounding box — only present while actively testing a
              scenario, same as the banner above. */}
          {activeOverride && (
            <div className="scenario-override-instructions">
              <ScenarioSubmitInstructions t={safeT} lang={lang} departmentKey={activeOverride.departmentKey} />
            </div>
          )}
        </div>
      ) : (
        chatBody
      )}
      {chatOptions}

      {/* Accessible Scroll Down Button — page-level utility (scrolls the whole
          window toward the footer), not scoped to either section above, so it
          lives outside both landmarks rather than nested inside the
          conversation-log region. position:fixed in CSS means its DOM
          location has no effect on where it renders visually.

          Deliberately mouse-only, not keyboard-operable: tabIndex="-1" keeps
          it out of the tab order on purpose — keyboard users already reach
          the chat area via normal tab flow, so this button isn't part of
          their expected path. The keydown handler (Enter/Space) below and
          the .scroll-down-btn:focus rule in chat.css are unreachable as a
          result — known, not a bug. Revisit only if the intended use case
          changes. */}
      <button
        className="scroll-down-btn"
        aria-label={safeT('homepage.scroll.ariaLabel')}
        title={safeT('homepage.scroll.title')}
        type="button"
        tabIndex="-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7 L12 15 M8 13 L12 17 L16 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Live region for character count alerts - mounts fresh each time to ensure re-announcement */}
        {charCountAlert && (
          <div role="alert" className="sr-only">
            {charCountAlert}
          </div>
        )}
      {/* Show chat date at bottom for review mode */}
      {readOnly && chatCreatedAt && (
        <div className="admin-date">
          <b>{safeAdminT("homepage.chat.review.chatDate")}</b> {formatChatDate(chatCreatedAt)}
        </div>
      )}
    </div>

  );
};

export default ChatInterface;
