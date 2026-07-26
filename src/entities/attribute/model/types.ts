import { PaginatedResponse } from '@shared/api';

export const ATTRIBUTE_TYPES = [
  'STRING',
  'TEXT',
  'IMAGE',
  'NUMERIC',
  'DATE',
  'PERIOD',
  'BOOLEAN',
  'SELECT',
] as const;

export type AttributeType = (typeof ATTRIBUTE_TYPES)[number];

export interface AttributeCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface SelectAttributeOption {
  id: string;
  label: string;
  value: string;
}

export interface Attribute {
  id: string;
  name: string;
  type: AttributeType;
  isSystem: boolean;
  lastUsedAt: string | null;
  version: number;
  category: Pick<AttributeCategory, 'id' | 'name'>;
  options?: SelectAttributeOption[];
}

export type PaginatedAttributes = PaginatedResponse<Attribute>;

export interface ListAttributesParams {
  prefix?: string;
  categoryId?: string;
  recentlyUsed?: boolean;
  limit?: number;
}

export interface CreateAttributeParams {
  name: string;
  type: AttributeType;
  categoryId: string;
  options?: Pick<SelectAttributeOption, 'label' | 'value'>[];
}

export interface UpdateAttributeParams {
  id: string;
  name: string;
  categoryId: string;
  version: number;
  options?: Pick<SelectAttributeOption, 'label' | 'value'>[];
}

export type DeleteAttributeParams = Pick<Attribute, 'id'>;
