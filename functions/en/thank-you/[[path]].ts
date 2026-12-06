import { injectRef } from '../../_lib/prefill';

export const onRequestGet: PagesFunction<{ ASSETS: Fetcher }> = ({ request, env }) => injectRef(request, env.ASSETS);
