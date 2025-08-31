import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { RotateCcw, AlertCircle } from 'lucide-react';

interface ReturnModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string | null;
}

export const ReturnModal = ({ isOpen, onClose, orderId }: ReturnModalProps) => {
  const [loading, setLoading] = useState(false);
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');

  const returnReasons = [
    'Defective or damaged item',
    'Item not as described',
    'Wrong item received',
    'Changed mind',
    'Item arrived late',
    'Quality issues',
    'Other'
  ];

  const handleSubmitReturn = async () => {
    if (!orderId || !reason.trim()) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please select a reason for return",
      });
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.functions.invoke('create-return', {
        body: {
          orderId,
          reason,
          description: description.trim()
        }
      });

      if (error) throw error;

      toast({
        title: "Return Request Submitted",
        description: "Your return request has been submitted successfully. We'll contact you soon.",
      });

      onClose();
      setReason('');
      setDescription('');
    } catch (error: any) {
      console.error('Return request error:', error);
      toast({
        variant: "destructive",
        title: "Request Failed",
        description: error.message || "Failed to submit return request. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5" />
            Request Return
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-amber-800 mb-1">Return Policy</p>
                <p className="text-amber-700">
                  Returns are accepted within 30 days of delivery. Items must be in original condition.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Return *</Label>
              <Select value={reason} onValueChange={setReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  {returnReasons.map((reasonOption) => (
                    <SelectItem key={reasonOption} value={reasonOption}>
                      {reasonOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Additional Details (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Please provide any additional details about the issue..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitReturn} 
              className="flex-1"
              disabled={loading || !reason.trim()}
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};