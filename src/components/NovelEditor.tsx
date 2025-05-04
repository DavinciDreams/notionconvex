import React, { useState } from 'react';
import { Editor, EditorInstance } from 'novel';
import 'novel/styles.css';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function NovelEditor() {
  const [content, setContent] = useState<string>('');
  const createDocument = useMutation(api.documents.create);

  const handleSave = async () => {
    if (content) {
      try {
        await createDocument({ 
          title: 'New Document', 
          content: content 
        });
      } catch (error) {
        console.error('Failed to save document', error);
      }
    }
  };

  return (
    <div className="p-4">
      <Editor 
        defaultValue="Start typing your document..."
        onUpdate={(editor: EditorInstance | null) => {
          if (editor) {
            setContent(editor.getHTML());
          }
        }}
      />
      <button 
        onClick={() => void handleSave()} 
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Save Document
      </button>
    </div>
  );
}
