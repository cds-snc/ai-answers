import React from 'react';
import { useTranslations } from '../../hooks/useTranslations.js';
import DataStoreService from '../../services/DataStoreService.js';
import DeleteByChatIdSection from './DeleteByChatIdSection.js';
import { resolveErrorMessage } from '../../utils/errorCodeMessage.js';

const DeleteChatSection = ({ lang = 'en' }) => {
  const { t } = useTranslations(lang);

  const handleDelete = async (chatId) => {
    try {
      await DataStoreService.deleteChat(chatId);
      // chatId is already validated against the UUID-style format
      // (isValidChatIdFormat, upstream in DeleteByChatIdSection) before this
      // runs, so plain replace is safe — it can't contain a `$` sequence the
      // way raw exception text below can.
      return { isError: false, text: t('admin.deleteChat.success').replace('{chatId}', chatId) };
    } catch (error) {
      console.error('Error deleting chat:', error);
      // Picked by the server's code, never its text. notFound: deleted by
      // someone else after the lookup. Anything else (network, server
      // error) gets one fixed message; the detail stays in the console.
      const text = resolveErrorMessage(error.code, {
        notFound: 'admin.deleteChat.notFound',
        notOwnChat: 'admin.deleteChat.notOwnChat',
        othersEvaluations: 'admin.deleteChat.othersEvaluations',
      }, 'admin.deleteChat.failed', t);
      return { isError: true, variant: 'error', text };
    }
  };

  return (
    <DeleteByChatIdSection
      lang={lang}
      titleKey="admin.deleteChat.title"
      idLabelKey="admin.deleteChat.idLabel"
      buttonLabelKey="admin.deleteChat.button"
      loadingLabelKey="admin.deleteChat.loading"
      notFoundMessageKey="admin.deleteChat.notFound"
      fieldId="chatId"
      onDelete={handleDelete}
    />
  );
};

export default DeleteChatSection;
