import { useTranslations } from 'next-intl';
import z from 'zod';

import { AttributeType } from '@entities/attribute';

import { MIN_SELECT_OPTIONS } from './constants';
import { optionSchema } from './createAttributeSchema';

type FormTranslates = ReturnType<
  typeof useTranslations<'attributeLibraryPage.form'>
>;

export function editAttributeSchema(type: AttributeType, t: FormTranslates) {
  return z
    .object({
      version: z.number().int().positive(),
      name: z.string().trim().min(1).max(150),
      categoryId: z.uuidv7({ error: t('errors.categoryRequired') }),
      options: z.array(optionSchema),
    })
    .superRefine((data, ctx) => {
      if (type !== 'SELECT') {
        if (data.options.length > 0) {
          ctx.addIssue({
            code: 'custom',
            path: ['options'],
            message: t('errors.optionsOnlyForSelect'),
          });
        }
        return;
      }
      if (data.options.length < MIN_SELECT_OPTIONS) {
        ctx.addIssue({
          code: 'custom',
          path: ['options'],
          message: t('errors.selectMinOptions', { min: MIN_SELECT_OPTIONS }),
        });
      }
      const values = data.options.map((o) => o.value);
      if (new Set(values).size !== values.length) {
        ctx.addIssue({
          code: 'custom',
          path: ['options'],
          message: t('errors.selectUniqueValues'),
        });
      }
    });
}

export type EditAttributeFormValues = z.infer<
  ReturnType<typeof editAttributeSchema>
>;
