import { usePreview } from '../content/ContentProvider';

export default function PreviewBar() {
  if (!usePreview()) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] flex items-center justify-center gap-3 bg-pad px-4 py-2.5 text-sm text-ink shadow-lg">
      <span>You're viewing an unpublished draft from the admin panel.</span>
      <a className="underline underline-offset-4" href={window.location.pathname}>View the live site</a>
    </div>
  );
}
