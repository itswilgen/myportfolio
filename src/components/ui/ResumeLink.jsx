import { FileText } from "lucide-react";

export default function ResumeLink({ href, className }) {
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      <FileText size={17} aria-hidden="true" /> Resume
    </a>
  );
}
