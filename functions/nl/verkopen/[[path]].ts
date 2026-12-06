import { prefillSellPage } from '../../_lib/prefill';

export const onRequestGet: PagesFunction<{ ASSETS: Fetcher }> = ({ request, env }) => prefillSellPage(request, env.ASSETS);
