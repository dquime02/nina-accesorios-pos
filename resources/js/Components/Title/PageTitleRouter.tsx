import { Link } from "@inertiajs/react";
import PageTitle from "./PageTitle";
import { ArrowBigLeft, ArrowLeft, ChevronLeft } from "lucide-react";

interface PageTitleRouterProps {
  url: string
  titulo_url: string
  titulo: string
}

export default function PageTitleRouter({ url, titulo_url, titulo }: PageTitleRouterProps) {
  return (
    <div>
      <PageTitle className="flex items-center gap-2">
        <Link
          href={url}
          className="text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-3"
        >
          <ArrowLeft size={26} />{titulo_url}
        </Link>
        <span className="font-medium text-indigo-600"> /</span> {titulo}
      </PageTitle>
    </div>
  )
}
