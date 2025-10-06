import { useMemo } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import type { EditorConfig } from 'ckeditor5';

export type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  toolbarItems?: string[];
  className?: string;
};

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  toolbarItems,
  className,
}: RichTextEditorProps) {
  const editorConfig: EditorConfig = useMemo(() => {
    return {
      placeholder,
      toolbar: {
        items: toolbarItems ?? [
          'heading',
          '|',
          'bold',
          'italic',
          'underline',
          'strikethrough',
          'link',
          'bulletedList',
          'numberedList',
          'blockQuote',
          '|',
          'undo',
          'redo',
        ],
      },
      link: {
        addTargetToExternalLinks: true,
      },
    } as EditorConfig;
  }, [placeholder, toolbarItems]);

  return (
    <div className={className}>
      <CKEditor
        // Type cast due to version skew between classic build and `ckeditor5` types.
        editor={ClassicEditor as unknown as any}
        data={value}
        config={editorConfig}
        onChange={(_, editor) => {
          const data = editor.getData();
          onChange(data);
        }}
      />
    </div>
  );
}
