import { useTranslations } from 'next-intl';
import z from 'zod';

import { ATTRIBUTE_TYPES } from '@entities/attribute';

import { MIN_SELECT_OPTIONS } from './constants';

type FormTranslates = ReturnType<
  typeof useTranslations<'attributeLibraryPage.form'>
>;

export const optionSchema = z.object({
  label: z.string().trim().min(1).max(150),
  value: z.string().trim().min(1).max(150),
});

export const createAttributeSchema = (t: FormTranslates) => {
  return z
    .object({
      name: z.string().trim().min(1).max(150),
      type: z.enum(ATTRIBUTE_TYPES),
      categoryId: z.uuidv7({ error: t('errors.categoryRequired') }),
      options: z.array(optionSchema),
    })
    .superRefine((data, context) => {
      if (data.type === 'SELECT') {
        if (data.options.length < MIN_SELECT_OPTIONS) {
          context.addIssue({
            code: 'custom',
            path: ['options'],
            message: t('errors.selectMinOptions', { min: MIN_SELECT_OPTIONS }),
          });
        }

        const values = data.options.map((option) => option.value);
        if (new Set(values).size !== values.length) {
          context.addIssue({
            code: 'custom',
            path: ['options'],
            message: t('errors.selectUniqueValues'),
          });
        }

        return;
      }

      if (data.options.length > 0) {
        context.addIssue({
          code: 'custom',
          path: ['options'],
          message: t('errors.optionsOnlyForSelect'),
        });
      }
    });
};

export type CreateAttributeFormValues = z.infer<
  ReturnType<typeof createAttributeSchema>
>;
