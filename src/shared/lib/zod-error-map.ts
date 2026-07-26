import { useTranslations } from 'next-intl';

type ValidationTranslates = ReturnType<typeof useTranslations<'validation'>>;

export const createZodErrorMap = (t: ValidationTranslates) => {
  return (issue: { code: string; input?: unknown }): string | undefined => {
    if (
      issue.code === 'invalid_type' &&
      (issue.input === undefined || issue.input === null)
    ) {
      return t('required');
    }
    if (issue.code === 'too_small') {
      return t('tooSmall');
    }
    if (issue.code === 'too_big') {
      return t('tooBig');
    }
    if (issue.code === 'invalid_format') {
      return t('invalid');
    }
    return t('invalid');
  };
};
