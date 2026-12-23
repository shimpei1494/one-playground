// deno-lint-ignore-file
/* eslint-disable */
// biome-ignore: needed import
import type { OneRouter } from 'one'

declare module 'one' {
  export namespace OneRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/`
      DynamicRoutes: `/notes/${OneRouter.SingleRoutePart<T>}`
      DynamicRouteTemplate: `/notes/[id]`
      IsTyped: true
      RouteTypes: {
        "/notes/[id]": RouteInfo<{ "id": string }, "/notes/[id]">
      }
    }
  }
}

type RouteInfo<Params extends object, Path extends string> = {
  Params: Params
  LoaderProps: import('one').LoaderProps<Params, OneRouter.LoaderSearchParams<Path>>
}