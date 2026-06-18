import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Inbox as InboxIcon, Mail, MailOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Complaint {
  id: string;
  subject: string;
  description: string;
  status: string;
  admin_response: string | null;
  created_at: string;
  updated_at: string;
}

export default function Inbox() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    fetchComplaints();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/auth");
    }
  };

  const fetchComplaints = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setComplaints(data || []);
    } catch (error) {
      console.error("Error fetching inbox:", error);
      toast({
        title: "Error",
        description: "Failed to load inbox messages",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      in_progress: "default",
      resolved: "default",
      closed: "destructive",
    };
    return <Badge variant={variants[status] || "secondary"}>{status}</Badge>;
  };

  const hasResponse = (complaint: Complaint) => {
    return complaint.admin_response && complaint.admin_response.trim() !== "";
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading inbox...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-8 flex items-center gap-3">
        <InboxIcon className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-4xl font-bold">Inbox</h1>
          <p className="text-muted-foreground">
            View responses from support team
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {complaints.length === 0 ? (
          <Card className="p-8 text-center">
            <InboxIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No messages yet</p>
          </Card>
        ) : (
          complaints.map((complaint) => (
            <Card
              key={complaint.id}
              className={`p-6 transition-all hover:border-primary/50 ${
                hasResponse(complaint) ? "border-primary/30" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  {hasResponse(complaint) ? (
                    <MailOpen className="w-5 h-5 text-primary mt-1" />
                  ) : (
                    <Mail className="w-5 h-5 text-muted-foreground mt-1" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">
                      {complaint.subject}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Submitted on {new Date(complaint.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                {getStatusBadge(complaint.status)}
              </div>

              <div className="space-y-4 ml-8">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Your message:
                  </p>
                  <p className="text-sm">{complaint.description}</p>
                </div>

                {hasResponse(complaint) && (
                  <div className="bg-secondary/30 rounded-lg p-4 border border-primary/20">
                    <p className="text-sm font-medium text-primary mb-2">
                      Admin Response:
                    </p>
                    <p className="text-sm">{complaint.admin_response}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Responded on {new Date(complaint.updated_at).toLocaleString()}
                    </p>
                  </div>
                )}

                {!hasResponse(complaint) && (
                  <p className="text-sm text-muted-foreground italic">
                    Awaiting response from support team...
                  </p>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
