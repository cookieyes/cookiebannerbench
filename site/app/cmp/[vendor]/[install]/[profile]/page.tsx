import { DetailPage } from "@/components/detail-page";
import { loadRun } from "@/data/source";
import { DEFAULT_SLICE } from "@/lib/config";
import { appForParams, detailMetadata, installParams } from "@/lib/detail";

/**
 * The detail page for a test profile other than the default, so a reader who
 * opens an installation from the leaderboard lands on the profile they were
 * looking at. The default profile lives at /cmp/<vendor>/<install>/.
 */
export const dynamicParams = false;
export function generateStaticParams() {
  const profiles = loadRun().profiles.filter((p) => p !== DEFAULT_SLICE.profile);
  return installParams().flatMap((slug) => profiles.map((profile) => ({ ...slug, profile })));
}
type Params = { params: Promise<{ vendor: string; install: string; profile: string }> };
export async function generateMetadata({ params }: Params) {
  const { profile, ...slug } = await params;
  return detailMetadata(appForParams(slug), profile);
}
export default async function Page({ params }: Params) {
  const { profile, ...slug } = await params;
  return <DetailPage app={appForParams(slug)} profile={profile} />;
}
