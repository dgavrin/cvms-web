import { useTranslations } from 'next-intl';

import { Attribute } from '@entities/attribute';
import { UseSelectionResult } from '@shared/hooks/useSelection';
import { Checkbox } from '@shared/ui/shadcn/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@shared/ui/shadcn/table';

interface AttributeLibraryTableProps {
  attributes: Attribute[];
  selection: UseSelectionResult<Attribute>;
}

export function AttributeLibraryTable({
  attributes,
  selection,
}: AttributeLibraryTableProps) {
  const t = useTranslations('attributeLibraryPage');

  const handleToggleAll = (value: boolean) => selection.toggleAllVisible(value);
  const handleToggleOne = (id: string) => (value: boolean) =>
    selection.toggleOne(id, value);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              checked={
                selection.allVisibleSelected
                  ? true
                  : selection.someVisibleSelected
              }
              indeterminate={selection.someVisibleSelected}
              onCheckedChange={handleToggleAll}
              aria-label={t('selectAll')}
            />
          </TableHead>
          <TableHead>{t('columns.name')}</TableHead>
          <TableHead>{t('columns.type')}</TableHead>
          <TableHead className="hidden sm:table-cell">
            {t('columns.category')}
          </TableHead>
          <TableHead className="hidden md:table-cell">
            {t('columns.system')}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {attributes.map((attribute) => {
          const checked = selection.selectedIds.has(attribute.id);
          const handleToggle = handleToggleOne(attribute.id);
          return (
            <TableRow
              key={attribute.id}
              data-state={checked ? 'selected' : undefined}
            >
              <TableCell>
                <Checkbox
                  checked={checked}
                  onCheckedChange={handleToggle}
                  aria-label={t('selectRow', { name: attribute.name })}
                />
              </TableCell>
              <TableCell className="max-w-40 truncate font-medium sm:max-w-none">
                {attribute.name}
              </TableCell>
              <TableCell>{t(`types.${attribute.type}`)}</TableCell>
              <TableCell className="hidden sm:table-cell">
                {attribute.category.name}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {attribute.isSystem ? t('system.yes') : t('system.no')}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
