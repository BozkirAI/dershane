import { useEffect } from 'react';
import {
  applyDocumentMeta,
  getRouteMeta,
  type RouteMeta,
  type RouteMetaContext,
} from './meta';
import { setRouteJsonLd } from './schema';

export function usePageSeo(
  pathname: string,
  context?: RouteMetaContext,
  jsonLd?: Record<string, unknown> | null,
): RouteMeta {
  const meta = getRouteMeta(pathname, context);

  useEffect(() => {
    applyDocumentMeta(meta);
    if (jsonLd !== undefined) {
      setRouteJsonLd('route-schema', jsonLd);
    } else {
      setRouteJsonLd('route-schema', null);
    }
  }, [meta, jsonLd]);

  return meta;
}
