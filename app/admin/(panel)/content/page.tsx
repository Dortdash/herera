import ContentEditor from '@/components/admin/ContentEditor';
import { requireUser } from '@/lib/auth';
import { getContent } from '@/lib/content';

export default async function ContentPage() {
  await requireUser();
  const content = await getContent();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Website content</h1>
          <p>Change images, event details, numbers, stories and questions. Press “Save and publish” and the website updates straight away.</p>
        </div>
      </div>
      <ContentEditor initial={content} />
    </>
  );
}
