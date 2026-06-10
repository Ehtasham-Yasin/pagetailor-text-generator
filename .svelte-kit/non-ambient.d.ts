
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/checkout" | "/api/generate" | "/api/scrape" | "/api/webhooks" | "/api/webhooks/stripe" | "/cancel" | "/dashboard" | "/login" | "/pricing" | "/success";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/api": Record<string, never>;
			"/api/checkout": Record<string, never>;
			"/api/generate": Record<string, never>;
			"/api/scrape": Record<string, never>;
			"/api/webhooks": Record<string, never>;
			"/api/webhooks/stripe": Record<string, never>;
			"/cancel": Record<string, never>;
			"/dashboard": Record<string, never>;
			"/login": Record<string, never>;
			"/pricing": Record<string, never>;
			"/success": Record<string, never>
		};
		Pathname(): "/" | "/api/checkout" | "/api/generate" | "/api/scrape" | "/api/webhooks/stripe" | "/cancel" | "/dashboard" | "/login" | "/pricing" | "/success";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}