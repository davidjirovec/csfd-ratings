// Smoke test for dependency updates: one live request through node-csfd-api, checks the shape the export relies on.
// Fetches only the first ratings page (one request), writes nothing.
import { csfd } from "node-csfd-api";

const user = process.env.CSFD_USER ?? "115923-bon-go";
const ratings = await csfd.userRatings(user, { page: 1 });

if (!Array.isArray(ratings) || ratings.length === 0) {
  throw new Error(`Expected ratings from page 1, got ${JSON.stringify(ratings)?.slice(0, 200)}`);
}
for (const r of ratings) {
  if (!r.title || !r.url) throw new Error(`Rating without title/url: ${JSON.stringify(r)}`);
  if (typeof r.userRating !== "number" || Number.isNaN(r.userRating) || r.userRating < 0 || r.userRating > 5) {
    throw new Error(`Bad userRating ${r.userRating} for ${r.title}`);
  }
}
console.log(`Smoke OK: ${ratings.length} ratings on page 1, first: ${ratings[0].title} (${ratings[0].userRating})`);
