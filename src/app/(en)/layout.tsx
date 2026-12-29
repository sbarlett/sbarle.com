import { Document } from "@/app/Document";
import { buildMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <Document locale="en">{children}</Document>;
}
