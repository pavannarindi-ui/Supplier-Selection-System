import { useState } from 'react';
import CSVUploadDialog from '../csv-upload-dialog';
import { Button } from '@/components/ui/button';

export default function CSVUploadDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open CSV Upload</Button>
      <CSVUploadDialog
        open={open}
        onOpenChange={setOpen}
        onUpload={(file) => console.log('File uploaded:', file.name)}
      />
    </div>
  );
}
