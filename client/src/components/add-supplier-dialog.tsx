import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AddSupplierDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (supplier: {
    name: string;
    cost: number;
    quality: number;
    delivery: number;
    reliability: number;
  }) => void;
}

export default function AddSupplierDialog({
  open,
  onOpenChange,
  onSubmit,
}: AddSupplierDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    cost: "",
    quality: "",
    delivery: "",
    reliability: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({
      name: formData.name,
      cost: Number(formData.cost),
      quality: Number(formData.quality),
      delivery: Number(formData.delivery),
      reliability: Number(formData.reliability),
    });
    setFormData({ name: "", cost: "", quality: "", delivery: "", reliability: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Supplier</DialogTitle>
          <DialogDescription>
            Enter the supplier details to add them to your database.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Supplier Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Acme Corp"
                required
                data-testid="input-name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cost">Cost ($)</Label>
                <Input
                  id="cost"
                  type="number"
                  value={formData.cost}
                  onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                  placeholder="5000"
                  required
                  min="0"
                  data-testid="input-cost"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quality">Quality (1-10)</Label>
                <Input
                  id="quality"
                  type="number"
                  value={formData.quality}
                  onChange={(e) => setFormData({ ...formData, quality: e.target.value })}
                  placeholder="8"
                  required
                  min="1"
                  max="10"
                  data-testid="input-quality"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="delivery">Delivery (days)</Label>
                <Input
                  id="delivery"
                  type="number"
                  value={formData.delivery}
                  onChange={(e) => setFormData({ ...formData, delivery: e.target.value })}
                  placeholder="5"
                  required
                  min="1"
                  data-testid="input-delivery"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reliability">Reliability (1-10)</Label>
                <Input
                  id="reliability"
                  type="number"
                  value={formData.reliability}
                  onChange={(e) => setFormData({ ...formData, reliability: e.target.value })}
                  placeholder="9"
                  required
                  min="1"
                  max="10"
                  data-testid="input-reliability"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" data-testid="button-submit">
              Add Supplier
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
