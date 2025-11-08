import { useState } from 'react';
import AddSupplierDialog from '../add-supplier-dialog';
import { Button } from '@/components/ui/button';

export default function AddSupplierDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <AddSupplierDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(supplier) => console.log('Supplier added:', supplier)}
      />
    </div>
  );
}
