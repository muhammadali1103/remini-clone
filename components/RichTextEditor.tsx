
import React, { useRef, useEffect } from 'react';
import { Icon } from './Icon';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, label }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  // Sync initial value once to avoid cursor jumping issues
  // Real-world robust implementation would need more complex state management,
  // but for this scope, we initialize and then trust onChange.
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML === '') {
        editorRef.current.innerHTML = value;
    }
  }, []);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const handleImage = () => {
    const url = prompt('Enter Image URL:');
    if (url) {
      exec('insertImage', url);
    }
  };

  const handleLink = () => {
    const url = prompt('Enter Link URL:');
    if (url) {
      exec('createLink', url);
    }
  };

  return (
    <div className="space-y-2">
       <label className="block text-sm font-medium">{label}</label>
       
       <div className="border border-gray-800 rounded-lg overflow-hidden bg-gray-950">
          {/* Toolbar */}
          <div className="flex flex-wrap gap-1 p-2 bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
             <ToolButton icon="Type" label="H2" onClick={() => exec('formatBlock', '<h2>')} />
             <ToolButton icon="Type" label="H3" onClick={() => exec('formatBlock', '<h3>')} />
             <div className="w-px h-6 bg-gray-700 mx-1 self-center"></div>
             <ToolButton icon="Bold" label="Bold" onClick={() => exec('bold')} />
             <ToolButton icon="Italic" label="Italic" onClick={() => exec('italic')} />
             <div className="w-px h-6 bg-gray-700 mx-1 self-center"></div>
             <ToolButton icon="List" label="List" onClick={() => exec('insertUnorderedList')} />
             <ToolButton icon="ImagePlus" label="Img" onClick={handleImage} />
             <ToolButton icon="Link" label="Link" onClick={handleLink} />
          </div>
          
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            className="w-full bg-gray-950 p-4 outline-none min-h-[400px] prose prose-invert prose-brand max-w-none focus:bg-gray-900/50 transition-colors"
            style={{ minHeight: '400px' }}
          />
       </div>
       <p className="text-xs text-gray-500">
         Select text and use the toolbar to format. Images will be inserted at cursor.
       </p>
    </div>
  );
};

const ToolButton: React.FC<{ icon?: string; label: string; onClick: (e: React.MouseEvent) => void }> = ({ icon, label, onClick }) => (
  <button 
    type="button"
    onMouseDown={(e) => { e.preventDefault(); onClick(e); }} // Prevent focus loss from editor
    className="px-3 py-1.5 hover:bg-gray-800 rounded text-xs font-medium text-gray-300 transition-colors flex items-center gap-1"
    title={label}
  >
    {icon && <Icon name={icon} size={14} />}
    {label}
  </button>
);
