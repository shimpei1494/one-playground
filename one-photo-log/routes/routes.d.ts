// deno-lint-ignore-file
/* eslint-disable */
// biome-ignore: needed import
import type { OneRouter } from 'one'

declare module 'one' {
  export namespace OneRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes:
        | `/`
        | `/new`
      DynamicRoutes: `/entries/${OneRouter.SingleRoutePart<T>}`
      DynamicRouteTemplate: `/entries/[id]`
      IsTyped: true
      RouteTypes: {
        "/entries/[id]": RouteInfo<{ "id": string }, "/entries/[id]">
      }
    }
  }
}

type RouteInfo<Params extends object, Path extends string> = {
  Params: Params
  LoaderProps: import('one').LoaderProps<Params, OneRouter.LoaderSearchParams<Path>>
}