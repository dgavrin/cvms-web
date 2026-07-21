'use client';

import {
  CheckCircle2Icon,
  DatabaseIcon,
  Loader2Icon,
  RefreshCwIcon,
  WifiOffIcon,
  XCircleIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useGetHealthQuery } from '@shared/api';
import { cn } from '@shared/lib/utils';
import { Button } from '@shared/ui/shadcn/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@shared/ui/shadcn/card';

import { isHealthResponse } from '../lib/healthResponseGuard';

export function HealthStatus() {
  const t = useTranslations('healthPage');
  const { data, error, isLoading, isFetching, isError, refetch } =
    useGetHealthQuery(undefined, { refetchOnFocus: true });

  const errorPayload =
    isError && error && 'data' in error && isHealthResponse(error.data)
      ? error.data
      : undefined;
  const payload = isError ? errorPayload : data;

  const isHealthy = payload?.status === 'ok';
  const database = payload?.details.database;
  const [description, StatusIcon] = isLoading
    ? [t('loading'), null]
    : !payload
      ? [t('unreachable'), WifiOffIcon]
      : isHealthy
        ? [t('healthy'), CheckCircle2Icon]
        : [t('unhealthy'), XCircleIcon];

  return (
    <Card
      className={cn(
        'w-full max-w-md border',
        !isLoading &&
          (isHealthy ? 'border-emerald-500/40' : 'border-destructive/40'),
      )}
    >
      <CardHeader className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            {StatusIcon ? (
              <StatusIcon
                className={cn(
                  'size-5',
                  isHealthy
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-destructive',
                )}
              />
            ) : null}
            {t('title')}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-10">
            <Loader2Icon className="size-8 animate-spin text-muted-foreground" />
          </div>
        ) : database ? (
          <div className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2.5 text-sm">
            <DatabaseIcon className="size-4 text-muted-foreground" />
            <span>{t('database', { status: database.status })}</span>
            <span
              className={cn(
                'ml-auto size-2.5 rounded-full',
                database.status === 'up'
                  ? 'animate-pulse bg-emerald-500'
                  : 'bg-destructive',
              )}
              aria-hidden
            />
          </div>
        ) : null}
      </CardContent>
      {!isLoading ? (
        <CardFooter className="justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isFetching || isLoading}
          >
            <RefreshCwIcon
              className={cn('size-4', isFetching && 'animate-spin')}
            />
            {t('refresh')}
          </Button>
        </CardFooter>
      ) : null}
    </Card>
  );
}
