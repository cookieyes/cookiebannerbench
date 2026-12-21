import { DetailPage } from "@/components/detail-page";
import { appForParams, detailMetadata, installParams } from "@/lib/detail";

type Params = { params: Promise<{ vendor: string; install: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return installParams();
}
export async function generateMetadata({ params }: Params) {
  return detailMetadata(appForParams(await params));
}
export default async function Page({ params }: Params) {
  return <DetailPage app={appForParams(await params)} />;
}
