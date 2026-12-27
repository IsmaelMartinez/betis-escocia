import {
  matchDetailMetadata,
  renderMatchDetail,
  type MatchDetailPageProps,
} from "@/components/pages/MatchDetailView";

export const generateMetadata = (props: MatchDetailPageProps) =>
  matchDetailMetadata(props, "es");

export default function MatchDetailPage(props: MatchDetailPageProps) {
  return renderMatchDetail(props, "es");
}
