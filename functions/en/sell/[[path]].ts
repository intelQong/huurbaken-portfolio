import { prefillSellPage } from '../../_lib/prefill';

export const onRequestGet: PagesFunction<{ ASSETS: Fetcher; TURNSTILE_SECRET: string }> = ({ request, env }) =>
  prefillSellPage(request, env.ASSETS, env.TURNSTILE_SECRET);
