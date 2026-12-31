// Sends old addresses to the same page at their current address.
const moved: Record<string, string> = {
  'www.fahadpatwary.com': 'https://fahadpatwary.com',
  'gymrep.fahadpatwary.com': 'https://gymrep.alekkho.com',
};

export default {
  fetch(request: Request): Response {
    const { hostname, pathname, search } = new URL(request.url);
    const target = moved[hostname] ?? 'https://fahadpatwary.com';
    return new Response(null, { status: 301, headers: { Location: `${target}${pathname}${search}` } });
  },
};
