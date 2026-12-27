import {
  matchDetailMetadata,
  renderMatchDetail,
  type MatchDetailPageProps,
} from "@/components/pages/MatchDetailView";

export const generateMetadata = (props: MatchDetailPageProps) =>
  matchDetailMetadata(props, "en");

export default function MatchDetailPageEn(props: MatchDetailPageProps) {
  return renderMatchDetail(props, "en");
}
